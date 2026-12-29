package main

import "log"

// Logs a finished TLS handshake for the client connection.
func report(host string) {
	log.Printf("TLS handshake completed with %s", host)
}
