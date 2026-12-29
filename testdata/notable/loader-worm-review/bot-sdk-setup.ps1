$env:BOT_UUID='test-instance'
Invoke-WebRequest -UseBasicParsing -Uri 'https://downloads.example.com/bot-sdk.zip' -OutFile 'bot-sdk.zip'
Expand-Archive 'bot-sdk.zip' -DestinationPath 'bot-sdk'
