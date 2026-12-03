const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

app.get("/api/status", (req, res) => {
  res.json({
    name: "SERVIDOR DE MINECRAFT",
    status: "online",
    edition: "Java",
    version: "1.0.0"
  });
});

app.get("/api/servers", (req, res) => {
  res.json([]);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("SERVIDOR DE MINECRAFT iniciado na porta " + PORT);
});
