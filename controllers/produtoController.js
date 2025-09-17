const Produto = require("../models/produtos");

// Listar todos
exports.getProdutos = async (req, res) => {
  try {
    const produtos = await Produto.find();
    res.json(produtos);
  } catch (err) {
    res.status(500).json({ msg: "Erro ao buscar produtos." });
  }
};

// Buscar por ID
exports.getProduto = async (req, res) => {
  try {
    const produto = await Produto.findById(req.params.id);
    if (!produto) return res.status(404).json({ msg: "Produto não encontrado." });
    res.json(produto);
  } catch (err) {
    res.status(500).json({ msg: "Erro ao buscar produto." });
  }
};

// Criar
exports.criarProduto = async (req, res) => {
  try {
    const { nome, descricao, preco } = req.body;
    if (!nome || !descricao || !preco) {
      return res.status(400).json({ msg: "Preencha todos os campos." });
    }
    const novoProduto = new Produto({ nome, descricao, preco });
    await novoProduto.save();
    res.status(201).json({ msg: "Produto criado com sucesso!", produto: novoProduto });
  } catch (err) {
    res.status(500).json({ msg: "Erro ao criar produto." });
  }
};

// Atualizar
exports.atualizarProduto = async (req, res) => {
  try {
    const { nome, descricao, preco } = req.body;
    const produto = await Produto.findByIdAndUpdate(
      req.params.id,
      { nome, descricao, preco },
      { new: true }
    );
    if (!produto) return res.status(404).json({ msg: "Produto não encontrado." });
    res.json({ msg: "Produto atualizado!", produto });
  } catch (err) {
    res.status(500).json({ msg: "Erro ao atualizar produto." });
  }
};

// Deletar
exports.deletarProduto = async (req, res) => {
  try {
    const produto = await Produto.findByIdAndDelete(req.params.id);
    if (!produto) return res.status(404).json({ msg: "Produto não encontrado." });
    res.json({ msg: "Produto excluído!" });
  } catch (err) {
    res.status(500).json({ msg: "Erro ao excluir produto." });
  }
};
