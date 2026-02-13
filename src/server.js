// src/server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { initWPP } = require("./services/wppService"); // ADICIONADO: Importação do serviço WPP

// Importação das rotas
const contactRoutes = require("./routes/contactRoutes");
const campaignRoutes = require("./routes/campaignRoutes");
const flowRoutes = require("./routes/flowRoutes");

// Inicia o Worker para processar a fila em segundo plano
require("./services/worker");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rota de Teste
app.get("/", (req, res) => {
  res.json({
    status: "online",
    message: "WPP Flow Engine rodando a todo vapor! 🚀",
  });
});

// Definição das Rotas
app.use("/contacts", contactRoutes);
app.use("/campaigns", campaignRoutes);
app.use("/flows", flowRoutes);

const PORT = process.env.PORT || 3000;

// Inicializa o WhatsApp e depois liga o servidor
initWPP()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🔥 Servidor rodando na porta ${PORT}`);
      console.log(`✅ WhatsApp conectado e pronto para disparos!`);
    });
  })
  .catch((err) => {
    console.error("❌ Falha ao iniciar o WhatsApp. O servidor não subiu.", err);
  });
