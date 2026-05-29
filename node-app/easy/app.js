// Load built-in Node.js tools (no installation required)
const os = require('os');

console.log("---------------------------------------");
console.log("👋 Hello from Node.js inside Docker!");
console.log(`💻 Container OS: ${os.type()} ${os.arch()}`);
console.log(`⏰ Container Uptime: ${os.uptime()} seconds`);
console.log("🐳 You successfully containerized Node.js!");
console.log("---------------------------------------");

