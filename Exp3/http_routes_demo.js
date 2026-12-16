const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200);
    res.end(JSON.stringify({ message: "Welcome to the FSD demo server" }));
    return;
  }

  if (req.method === "GET" && req.url === "/about") {
    res.writeHead(200);
    res.end(JSON.stringify({ page: "About", subject: "Full Stack Development" }));
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "Route not found" }));
});

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

// Try http://localhost:3001/ and http://localhost:3001/about
// Stop the server with Ctrl + C.
