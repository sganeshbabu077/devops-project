const http = require('http');

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');  // ✅ fix
  res.end("Hello Ganesh ");
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});