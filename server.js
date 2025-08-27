const http = require('http');

const PORT = 3000;
let grahambars = [];

function getRequestBody(req) {
  return new Promise((resolve) => {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try { resolve(JSON.parse(body)); }
      catch { resolve({}); }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const url = req.url;  
  const method = req.method;

  
  if (url === "/" && method === "GET") {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    return res.end("Welcome to Graham Bar API!!");
  }

  
  if (url === "/grahambars") {
    if (method === "GET") {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(grahambars));
    }

    if (method === "POST") {
      const body = await getRequestBody(req);
      const newBar = {
        id: grahambars.length + 1,
        name: body.name,
        flavor: body.flavor,
        price: body.price
      };
      grahambars.push(newBar);
      res.writeHead(201, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(newBar));
    }
  }

  
  if (url.startsWith("/grahambars/")) {
    const id = parseInt(url.split("/")[2]);
    const barIndex = grahambars.findIndex(g => g.id === id);

    if (barIndex === -1) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ message: "Flavor not found" }));
    }

    if (method === "GET") {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(grahambars[barIndex]));
    }

    if (method === "PUT") {
      const body = await getRequestBody(req);
      grahambars[barIndex].name = body.name || grahambars[barIndex].name;
      grahambars[barIndex].flavor = body.flavor || grahambars[barIndex].flavor;
      grahambars[barIndex].price = body.price || grahambars[barIndex].price;
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(grahambars[barIndex]));
    }

    if (method === "DELETE") {
      const deleted = grahambars.splice(barIndex, 1);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ message: "Deleted successfully", deleted }));
    }
  }

  
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end("Route not found");
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
