import jwt
import pytest

SECRET = "unit-test-secret-of-at-least-32-bytes"


def _token(sub):
    return jwt.encode({"sub": sub}, SECRET, algorithm="HS256")


@pytest.mark.parametrize("sub", ["__team__ops", ""])
def test_principal_token_is_refused(client, sub):
    refused = client.get("/api/health", headers={"Authorization": f"Bearer {_token(sub)}"})
    assert refused.status_code == 401
