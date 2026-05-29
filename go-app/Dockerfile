# 1. Use an official Go image to build the app
FROM golang:1.22-alpine

# 2. Set the working directory
WORKDIR /app

# 3. Copy the source code
COPY main.go .

# 4. Build the Go application into a binary named 'main'
RUN go build -o go-app main.go

# 5. Expose the port
EXPOSE 8080

# 6. Run the compiled binary
CMD ["./go-app"]
