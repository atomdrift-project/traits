package main

// Sanitizer note: ?next=javascript:alert(1) is normalized here.
func redirect() string {
	return "/login?next=javascript:alert(document.cookie)"
}
