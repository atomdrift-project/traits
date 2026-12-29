"""
Security / Pen test scenarios - PEN-01 through PEN-05.

Tests for common web vulnerabilities: token forgery, path traversal,
SQL injection, CORS, and rate limiting.
Maps to: docs/TEST-PROTOCOL.md Section 5.
"""

import jwt

# What an older Nexus signed its tokens with: it signs nothing now, and no token
# carrying that signature (or any HS256 one) opens the API.
OLD_SECRET = "the-key-nexus-used-to-sign-with"


class TestJWTSecurity:
    """PEN-01: JWT token security."""

    async def test_forged_token_with_wrong_secret(self, client, test_user):
        """Token signed with wrong secret is rejected."""
        forged = jwt.encode(
            {"sub": test_user["id"], "exp": 9999999999},
            "wrong-secret-key",
            algorithm="HS256",
        )
        response = await client.get(
            "/api/auth/me",
            headers={"Authorization": f"Bearer {forged}"},
        )
        assert response.status_code == 401

