#!/bin/sh
# Vultr Marketplace image preparation
clean_logs() {
  : > /var/log/auth.log
}
clean_logs
