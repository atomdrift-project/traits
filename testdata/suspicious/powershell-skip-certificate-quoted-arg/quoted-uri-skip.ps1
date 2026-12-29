# Turn off certificate checks for one call to a lab endpoint with a quoted URI.
Invoke-RestMethod -Uri "https://self-signed.example.test/api" -Method Post -SkipCertificateCheck
