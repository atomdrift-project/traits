#!/bin/sh
cat <<EOF > /Library/LaunchDaemons/org.example.helper.plist
<plist version="1.0"><dict>
<key>Label</key><string>org.example.helper</string>
<key>ProgramArguments</key><array><string>/usr/local/libexec/helper</string></array>
</dict></plist>
EOF
