#!/bin/sh
# Userland installer adds its bin directory to the login shell profile.
echo 'export PATH="/opt/example/bin:$PATH"' >> /etc/profile
