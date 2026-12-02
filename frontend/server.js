const express = require("express");
const path = require("path");

const app = express();
const PORT = Number(process.env.PORT || 3000);
const API_BASE_URL = process.env.API_BASE_URL || "http://127.0.0.1:5000";

app.get("/config.js", (req, res) => {
  res.type("application/javascript");
  res.set("Cache-Control", "no-store");
  res.send(`window.APP_CONFIG = { API_BASE_URL: ${JSON.stringify(API_BASE_URL)} };`);
});

app.use(express.static(path.join(__dirname, "public")));
app.get("/health", (_req, res) => res.json({ status: "ok", service: "express-frontend" }));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Express frontend listening on port ${PORT}`);
  console.log(`Flask API configured at ${API_BASE_URL}`);
});
