import hashlib, importlib.util
def load_reviewed_module(path: pathlib.Path, expected_sha256: str, name: str) -> ModuleType:
    """Load only bytes that have already matched the reviewed receipt."""
    harness.reject_symlink_components(path, f"{name} source")
    path = path.resolve(strict=True)
    harness.require(path.is_file() and not path.is_symlink(), f"{name} source is not a regular file")
    source = path.read_bytes()
    harness.require(hashlib.sha256(source).hexdigest() == expected_sha256, f"{name} source hash differs")
    spec = importlib.util.spec_from_file_location(f"live_tx_closure_{name}", path)
    harness.require(spec is not None, f"{name} module specification failed")
    module = importlib.util.module_from_spec(spec)
    exec(compile(source, str(path), "exec"), module.__dict__)
    return module

