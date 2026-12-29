#!/bin/bash
nohup bash "$worker" >/dev/null 2>&1 &
disown 2>/dev/null
