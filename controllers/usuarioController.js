const Usuario = require("../models/usuario");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { enviarEmailCadastro } = require("./emailService");

// Registrar usuário
exports.registrarUsuario = async (req, res) => {
  try {
    const { nome, email, senha } = req.body;

    if (!nome || !email || !senha) {
      return res.status(400).json({ msg: "Preencha todos os campos." });
    }

    // Verifica se usuário já existe
    const usuarioExiste = await Usuario.findOne({ email });
    if (usuarioExiste) {
      return res.status(400).json({ msg: "E-mail já registrado." });
    }

    // Criptografa senha
    const senhaHash = await bcrypt.hash(senha, 10);

    const novoUsuario = new Usuario({
      nome,
      email,
      senha: senhaHash
    });

    await novoUsuario.save();

    // Envia e-mail de cadastro
    await enviarEmailCadastro(email, nome);

    res.status(201).json({ msg: "Usuário cadastrado com sucesso!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erro ao registrar usuário." });
  }
};

// Login usuário
exports.loginUsuario = async (req, res) => {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(400).json({ msg: "Preencha todos os campos." });
    }

    const usuario = await Usuario.findOne({ email });
    if (!usuario) {
      return res.status(400).json({ msg: "Usuário não encontrado." });
    }

    const senhaValida = await bcrypt.compare(senha, usuario.senha);
    if (!senhaValida) {
      return res.status(400).json({ msg: "Senha incorreta." });
    }

    // Gera token JWT
    const token = jwt.sign(
      { id: usuario._id, email: usuario.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ msg: "Login realizado com sucesso!", token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erro ao fazer login." });
  }
};
