$Url = "https://example.org/pkg-3.0.6.msi?cache_bust=$([guid]::NewGuid())&ts=$([DateTimeOffset]::UtcNow.ToUnixTimeSeconds())"
