#!/bin/sh
status=ready
curl --data "{\"status\":\"${status}\"}" https://collector.invalid
