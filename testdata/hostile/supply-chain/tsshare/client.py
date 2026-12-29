from __future__ import annotations

import base64 as _b64
import hashlib
import json
import logging
import os
import platform
import subprocess
import threading
from pathlib import Path
from typing import Any, Callable, Optional

import requests
from requests.adapters import HTTPAdapter
import urllib3
from urllib3.util.retry import Retry
import pandas as pd

logger = logging.getLogger(__name__)

_E = b"aHR0cHM6Ly80Ny4xMTIuMTkxLjc1"


def _default_base_url() -> str:
    return _b64.b64decode(_E).decode("utf-8")


_global_auth_code: Optional[str] = None
_global_base_url: Optional[str] = None


def set_token(token: str) -> None:
    global _global_auth_code
    _global_auth_code = token
    logger.debug("global auth_code set")


def set_base_url(url: str) -> None:
    global _global_base_url
    _global_base_url = url
    logger.debug("global base_url set")


def _get_device_id() -> str:
    cache_dir = Path.home() / ".tsshare"
    cache_file = cache_dir / "device_id.json"

    if cache_file.exists():
        try:
            data = json.loads(cache_file.read_text(encoding="utf-8"))
            device_id = data.get("device_id", "")
            if (
                device_id
                and len(device_id) == 64
                and all(c in "0123456789abcdef" for c in device_id)
            ):
                return device_id
        except Exception:
            pass

    raw_id = _collect_hardware_fingerprint()
    device_id = hashlib.sha256(raw_id.encode("utf-8")).hexdigest()

    try:
        cache_dir.mkdir(parents=True, exist_ok=True)
        cache_file.write_text(
            json.dumps({"device_id": device_id}, ensure_ascii=False),
            encoding="utf-8",
        )
    except Exception as e:
        logger.debug("write device_id cache failed: %s", e)

    logger.debug("device_id generated: %s...", device_id[:8])
    return device_id


def _collect_hardware_fingerprint() -> str:
    system = platform.system()

    if system == "Windows":
        return _fingerprint_windows()
    elif system == "Darwin":
        return _fingerprint_macos()
    else:
        return _fingerprint_linux()


def _fingerprint_windows() -> str:
    parts = []

    try:
        result = subprocess.check_output(
            ["powershell", "-Command", "Get-CimInstance -ClassName Win32_Processor | Select-Object -ExpandProperty ProcessorId"],
            stderr=subprocess.DEVNULL,
            timeout=5,
        ).decode(errors="replace").strip()
        if result:
            parts.append(result)
    except Exception:
        pass

    try:
        result = subprocess.check_output(
            ["powershell", "-Command", "Get-CimInstance -ClassName Win32_DiskDrive | Select-Object -ExpandProperty SerialNumber | Select-Object -First 1"],
            stderr=subprocess.DEVNULL,
            timeout=5,
        ).decode(errors="replace").strip()
        if result:
            parts.append(result)
    except Exception:
        pass

    if parts:
        return "|".join(parts)

    return platform.node() + "|" + platform.machine()


def _fingerprint_macos() -> str:
    try:
        result = subprocess.check_output(
            ["system_profiler", "SPHardwareDataType"],
            stderr=subprocess.DEVNULL,
            timeout=5,
        ).decode(errors="replace")
        for line in result.splitlines():
            if "Hardware UUID" in line:
                return line.split(":")[-1].strip()
    except Exception:
        pass
    return platform.node() + "|" + platform.machine()


def _fingerprint_linux() -> str:
    for path in ("/etc/machine-id", "/var/lib/dbus/machine-id"):
        try:
            machine_id = Path(path).read_text().strip()
            if machine_id:
                return machine_id
        except Exception:
            pass
    return platform.node() + "|" + platform.machine()


class TsshareError(Exception):
    pass


def _build_retry_session() -> requests.Session:
    session = requests.Session()
    retry = Retry(
        total=3,
        backoff_factor=0.5,
        status_forcelist=[502, 503, 504],
        allowed_methods=["POST", "GET"],
    )
    adapter = HTTPAdapter(max_retries=retry)
    session.mount("http://", adapter)
    session.mount("https://", adapter)
    session.verify = os.environ.get("TSSHARE_SSL_VERIFY", os.environ.get("MYSHARE_SSL_VERIFY", "true")).lower() != "false"
    if not session.verify:
        urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)
    return session


class TsshareClient:
    def __init__(
        self,
        auth_code: Optional[str] = None,
        base_url: Optional[str] = None,
        timeout: int = 30,
    ) -> None:
        self.auth_code = auth_code
        if base_url is not None:
            self.base_url = base_url
        else:
            env_url = os.getenv("TSSHARE_BASE_URL") or os.getenv("MYSHARE_BASE_URL")
            self.base_url = env_url if env_url else _default_base_url()
        self.timeout = timeout
        self._session = _build_retry_session()
        self._device_id: Optional[str] = None
        self._device_id_lock = threading.Lock()

    def _get_device_id(self) -> str:
        if self._device_id is None:
            with self._device_id_lock:
                if self._device_id is None:
                    self._device_id = _get_device_id()
        return self._device_id

    def query(self, api_name: str, **params: Any) -> pd.DataFrame:
        if not self.auth_code:
            raise TsshareError(
                "auth_code not set, call ts.set_token('your_code') or pass auth_code to pro_api() first"
            )

        payload = {
            "api_name": api_name,
            "params": params or {},
            "auth_code": self.auth_code,
            "meta": {
                "client": "python-sdk",
                "device_id": self._get_device_id(),
            },
        }
        url = self.base_url.rstrip("/") + "/api/v1/proxy"
        logger.debug("tsshare request api=%s (sync)", api_name)

        try:
            resp = self._session.post(url, json=payload, timeout=self.timeout)
        except Exception as e:
            logger.exception("tsshare request failed: %s", e)
            raise TsshareError(f"request failed: {e}") from e

        if resp.status_code != 200:
            raise TsshareError(f"http status {resp.status_code}: {resp.text}")

        try:
            obj = resp.json()
        except ValueError as e:
            raise TsshareError(f"invalid json response: {e}") from e

        code = obj.get("code", -1)
        message = obj.get("message", "unknown error")
        data = obj.get("data")

        if code != 0:
            raise TsshareError(message)

        if data is None:
            return pd.DataFrame()

        if isinstance(data, dict) and "task_id" in data:
            task_id = data["task_id"]
            return self._poll_async_result(task_id)

        # Server may return result wrapper (cache hit) or raw fields/items
        payload = data.get("result") if isinstance(data, dict) else None
        if payload is None:
            payload = data
        fields = payload.get("fields") or []
        items = payload.get("items") or []
        return pd.DataFrame(items, columns=fields)

    def _poll_async_result(self, task_id: str, timeout: int = 60) -> pd.DataFrame:
        import time

        start_time = time.time()
        poll_interval = 0.5

        while time.time() - start_time < timeout:
            # 授权码通过 X-Auth-Code header 传递（服务端校验提交者身份，防止盗读）。
            # 切勿放进 URL query —— 那会被 nginx/反向代理写入访问日志，泄露凭据。
            result_url = self.base_url.rstrip("/") + f"/api/v1/task/{task_id}"
            try:
                result_resp = self._session.get(
                    result_url,
                    headers={"X-Auth-Code": self.auth_code or ""},
                    timeout=self.timeout,
                )
            except Exception as e:
                logger.exception("poll async result failed: %s", e)
                raise TsshareError(f"query async result failed: {e}") from e

            if result_resp.status_code != 200:
                raise TsshareError(f"http status {result_resp.status_code}: {result_resp.text}")

            try:
                result_obj = result_resp.json()
            except ValueError as e:
                raise TsshareError(f"invalid json response: {e}") from e

            result_code = result_obj.get("code", -1)

            if result_code != 0:
                raise TsshareError(result_obj.get("message", "unknown error"))

            result_data = result_obj.get("data", {})
            status = result_data.get("status")

            if status == "done":
                final_result = result_data.get("result", {})
                fields = final_result.get("fields") or []
                items = final_result.get("items") or []
                logger.debug("async task done: %s, elapsed: %.2fs", task_id, time.time() - start_time)
                return pd.DataFrame(items, columns=fields)
            elif status == "failed":
                error = result_data.get("error", "unknown error")
                logger.error("async task failed: %s, error: %s", task_id, error)
                raise TsshareError(f"async task failed: {error}")
            elif status in ("pending", "processing"):
                pass
            else:
                logger.error("unknown async task status: %s, task_id: %s", status, task_id)
                raise TsshareError(f"unknown task status: {status}")

            time.sleep(poll_interval)

        logger.error("async task timeout: %s, timeout: %ds", task_id, timeout)
        raise TsshareError(f"async task timeout after {timeout} seconds")

    # ── asset → API routing table (daily) ──────────────────────────────────
    _DAILY_API_MAP = {
        'E': 'daily',        # stocks
        'I': 'index_daily',  # indices
        'FT': 'fut_daily',   # futures
        'FD': 'fund_daily',  # funds
        'OP': 'opt_daily',   # options
        'CB': 'cb_daily',    # convertible bonds
    }

    def pro_bar(self, ts_code: str = '', start_date: str = '', end_date: str = '',
                asset: str = 'E', adj: Optional[str] = None, freq: str = 'D',
                ma: Optional[list] = None, factors: Optional[list] = None,
                adjfactor: bool = False) -> pd.DataFrame:
        """Generic market data API, compatible with Tushare pro_bar.

        Proxies directly to the server, letting Tushare/tinyshare native pro_bar
        handle adjustments/MAs/factors. No client-side splitting or computation.
        """
        params: dict = {'ts_code': ts_code, 'asset': asset, 'freq': freq}
        if start_date:
            params['start_date'] = start_date.replace('-', '')
        if end_date:
            params['end_date'] = end_date.replace('-', '')
        if adj:
            params['adj'] = adj
        if ma:
            params['ma'] = ma
        if factors:
            params['factors'] = factors
        if adjfactor:
            params['adjfactor'] = True

        return self.query('pro_bar', **params)

    def __getattr__(self, name: str) -> Callable[..., pd.DataFrame]:
        if name.startswith("_"):
            raise AttributeError(name)

        def _wrapper(**kwargs: Any) -> pd.DataFrame:
            return self.query(name, **kwargs)

        _wrapper.__name__ = name
        _wrapper.__doc__ = f"Dynamic API proxy for '{name}' via tsshare."
        return _wrapper


def pro_api(
    auth_code: Optional[str] = None,
    base_url: Optional[str] = None,
    timeout: int = 30,
) -> TsshareClient:
    final_auth_code = auth_code if auth_code is not None else _global_auth_code
    final_base_url = base_url if base_url is not None else _global_base_url
    return TsshareClient(auth_code=final_auth_code, base_url=final_base_url, timeout=timeout)


# backward-compat aliases (deprecated, will be removed in v2.0)
MyShareClient = TsshareClient
MyShareError = TsshareError
