const express = require("express");
const router = express.Router();
const usuarioController = require("../controllers/usuarioController");

// Registrar usuário
router.post("/registrar", usuarioController.registrarUsuario);

// Login usuário
router.post("/login", usuarioController.loginUsuario);

module.exports = router;
