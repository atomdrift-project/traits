#!/bin/sh
ssh -o "ProxyCommand=sh -c 'printf transport'" example.invalid
