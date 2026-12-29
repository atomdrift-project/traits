package main

import (
	"encoding/base64"
	"fmt"
	"os"
)

func main() {
	blob := base64.StdEncoding.EncodeToString([]byte(os.Getenv("PUBLIC_VALUE")))
	fmt.Println(blob)
}
