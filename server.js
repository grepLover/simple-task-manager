import http from "node:http";
import serveStatic from "./util/serveStatic.js";
import createTask from "./util/createTask.js";
import getTasks from "./util/getTasks.js";

const PORT = 3000;
let __dirname = import.meta.dirname;

const server = http.createServer(async (req, res) => {
  if (req.url === "/" && req.method === "GET") {
    await serveStatic(res, __dirname, "index.html");
  } else if (req.url === "/style.css" && req.method === "GET") {
    await serveStatic(res, __dirname, "style.css");
  } else if (req.url === "/index.js" && req.method === "GET") {
    await serveStatic(res, __dirname, "index.js");
  } else if (req.url.startsWith("/api/tasks") && req.method === "GET") {
    getTasks(res, __dirname);
  } else if (req.url.startsWith("/api/tasks") && req.method === "POST") {
    createTask(req, res, __dirname);
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Invalid action");
    return;
  }
});

server.listen(PORT, () => {
  console.log(`Server running at ${PORT}`);
});
