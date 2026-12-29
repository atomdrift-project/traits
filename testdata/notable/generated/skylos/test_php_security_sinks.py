import pytest

def test_new_php_findings_reach_listing_and_gate(tmp_path):
    path = tmp_path / "ping.php"
    path.write_text(
        "<?php\nexec('ping ' . $_GET['h']);\nexec('uptime');\n", encoding="utf-8"
    )
    result = json.loads(
        analyze(str(path), enable_danger=True, grep_verify=False, grep_cache=False)
    )
    view = apply_advice_policy({"danger": result.get("danger", [])})
    listed = [f["rule_id"] for f in view["danger"] if is_listed(f, "danger")]
    assert listed == ["SKY-D212"]
    passed, _ = check_gate(result, {})
    assert passed is False
