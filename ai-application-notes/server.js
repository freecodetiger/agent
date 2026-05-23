const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const port = Number(process.env.PORT || 80);
const password = process.env.NOTES_PASSWORD;
const realm = "AI Notes";

if (!password) {
  console.error("NOTES_PASSWORD is required.");
  process.exit(1);
}

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml"
};

function authorized(req) {
  const header = req.headers.authorization || "";
  if (!header.startsWith("Basic ")) return false;

  const raw = Buffer.from(header.slice(6), "base64").toString("utf8");
  const index = raw.indexOf(":");
  const supplied = index >= 0 ? raw.slice(index + 1) : raw;
  return supplied === password;
}

function deny(res) {
  res.writeHead(401, {
    "WWW-Authenticate": `Basic realm="${realm}", charset="UTF-8"`,
    "Content-Type": "text/plain; charset=utf-8"
  });
  res.end("Authentication required.");
}

function resolvePath(url) {
  const parsed = new URL(url, "http://localhost");
  const decoded = decodeURIComponent(parsed.pathname);
  const clean = path.normalize(decoded).replace(/^(\.\.[/\\])+/, "");
  const requested = clean === "/" ? "/index.html" : clean;
  const filePath = path.join(root, requested.replace(/^[/\\]+/, ""));

  if (!filePath.startsWith(root)) return null;
  return filePath;
}

const server = http.createServer((req, res) => {
  if (!authorized(req)) {
    deny(res);
    return;
  }

  const filePath = resolvePath(req.url);
  if (!filePath) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.stat(filePath, (statError, stat) => {
    if (statError || !stat.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": mimeTypes[ext] || "application/octet-stream",
      "Cache-Control": ext === ".html" ? "no-cache" : "public, max-age=3600"
    });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(port, "0.0.0.0", () => {
  console.log(`AI notes server listening on ${port}`);
});
