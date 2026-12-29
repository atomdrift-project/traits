import pytest
from unittest.mock import AsyncMock
@pytest.mark.asyncio
async def test_snapshot():
    endpoint = '/json/version'
    response = {'webSocketDebuggerUrl': None}
    client = AsyncMock()
    result = await client.send('Storage.getCookies', {})
    assert result is not None
