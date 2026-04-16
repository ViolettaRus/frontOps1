const express = require("express");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.get("/", (_req, res) => {
  res.type("text/html; charset=utf-8").send(
    `<!DOCTYPE html>
<html lang="ru">
<head><meta charset="utf-8"><title>FrontOps</title></head>
<body>
  <h1>Приложение работает</h1>
  <p>GET <code>/</code> — эта страница.</p>
  <p>Дополнительно: <a href="/health">/health</a>, <a href="/api/info">/api/info</a></p>
</body>
</html>`
  );
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

app.get("/api/info", (_req, res) => {
  res.json({
    service: "frontops-hw-server",
    node: process.version,
    time: new Date().toISOString(),
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Listening on http://0.0.0.0:${PORT}`);
});
