const http = require("http");

const PORT = 3005;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello from Node.js inside Docker container!\n");
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
