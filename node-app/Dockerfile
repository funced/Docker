# 1. Use an official Node.js image
FROM node:20-alpine

# 2. Set the working directory
WORKDIR /app

# 3. Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# 4. Copy the application code
COPY server.js .

# 5. Expose the port
EXPOSE 3000

# 6. Run the application
CMD ["node","server.js"]
