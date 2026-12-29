#!/usr/bin/env bash
# Clone the Datadog test workbench repository.
git clone https://github.com/DataDog/system-tests.git
sudo setenforce 0
sudo sed -i 's/enforcing/disabled/g' /etc/selinux/config
