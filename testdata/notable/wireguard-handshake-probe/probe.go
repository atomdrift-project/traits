package main

import "log"

// Reports handshake traffic from a WireGuard endpoint probe.
func report(kind string) {
	log.Printf("Received handshake_initiation from %s", kind)
}
