const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const conectarDB = require("./config/db");

// Configurar variáveis de ambiente
dotenv.config();

// Criar app
const app = express();

// Conectar ao banco de dados
conectarDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Servir arquivos estáticos (HTML, CSS, JS) se quiser acessar front-end local
app.use(express.static(path.join(__dirname, "public"))); // coloque seus HTML, CSS e JS na pasta "public"

// Rotas da API
const produtoRoutes = require("./routes/produtoRoutes");
const usuarioRoutes = require("./routes/usuarioRoutes");

app.use("/api/produtos", produtoRoutes);
app.use("/api/usuarios", usuarioRoutes);

// Rota de teste
app.get("/", (req, res) => {
  res.send("API de Eletrônicos funcionando 🚀");
});

// Porta
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
