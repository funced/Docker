# Step 1: Start with a clean, official Node.js foundation
FROM node:20-alpine

# Step 2: Create a workspace folder inside the container
WORKDIR /my-node

# Step 3: Copy the app.js file from your computer into the container
COPY app.js .

# Step 4: Tell Docker to run the script automatically when it starts
CMD ["node","app.js"]
