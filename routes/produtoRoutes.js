const express = require("express");
const router = express.Router();
const produtoController = require("../controllers/produtoController");
const auth = require("../middleware/auth");

// Rotas
router.post("/cadastrar", produtoController.criarProduto);
router.get("/listar", produtoController.getProdutos);
router.get("/:id", produtoController.getProduto);
router.put("/:id", produtoController.atualizarProduto);
router.delete("/:id", produtoController.deletarProduto);

module.exports = router;
