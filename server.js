const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Rota teste
app.get("/", (req, res) => res.send("Backend rodando!"));

// Exemplo de rota para QR code (vai chamar connect.js futuramente)
app.get("/connect", (req, res) => {
  res.json({ qrCode: "Aqui vai o QR code do WhatsApp" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
