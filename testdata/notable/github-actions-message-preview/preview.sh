#!/bin/bash
body=$(curl -s https://api.example.com/status)
echo "reply: ${body:0:2000}"
