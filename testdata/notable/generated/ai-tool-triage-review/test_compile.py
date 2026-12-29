import pytest

source = "answer = 42"
_code = compile(source, "<generated>", "exec")
namespace = {}
exec(_code, namespace)

def test_answer():
    assert namespace["answer"] == 42
