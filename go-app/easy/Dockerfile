# Step 1: Start with a clean, official Go building foundation
FROM golang:1.22-alpine

# Step 2: Create a workspace folder inside the container
WORKDIR /app

# Step 3: Copy the main.go file from your computer into the container
COPY main.go .

# Step 4: Compile the Go code into a fast, runnable binary file named "my_app"
RUN go build -o my_app main.go

# Step 5: Tell Docker to run the compiled binary automatically when it starts
CMD ["./my_app"]
