#!/bin/sh
gcc log_cleaner.c -o .../log_cleaner
.../log_cleaner "$1"
