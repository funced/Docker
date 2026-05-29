package main

import (
	"fmt"
	"time"
)

func main() {
	currentYear := time.Now().Year()

	fmt.Println("---------------------------------------")
	fmt.Println("🚀 Hello from Go inside a Docker Container!")
	fmt.Println("📅 The current year is:", currentYear)
	fmt.Println("🐳 You successfully containerized Go!")
	fmt.Println("---------------------------------------")
}
