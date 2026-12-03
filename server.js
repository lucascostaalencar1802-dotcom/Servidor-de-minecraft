const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

const servers = [];
let nextId = 1;

app.get("/api/status", (req, res) => {
  res.json({
    name: "SERVIDOR DE MINECRAFT",
    status: "online",
    edition: "Java"
  });
});

app.get("/api/servers", (req, res) => {
  res.json(servers);
});

app.post("/api/servers", (req, res) => {
  const { name, version } = req.body;

  if (!name || !version) {
    return res.status(400).json({
      error: "Nome e versão são obrigatórios"
    });
  }

  if (servers.length >= 5) {
    return res.status(400).json({
      error: "Limite de demonstração atingido"
    });
  }

  const server = {
    id: nextId++,
    name,
    version,
    edition: "Java",
    status: "Offline"
  };

  servers.push(server);

  res.status(201).json(server);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("SERVIDOR DE MINECRAFT iniciado!");
});
