const linhaService = require('../services/linhaService');

function listarLinhas(req, res) {
  const lista = linhaService.listar();
  res.json(lista);
}

function criarLinha(req, res) {
  const nova = linhaService.adicionar(req.body);
  res.status(201).json({ mensagem: 'Linha cadastrada com sucesso!', linha: nova });
}

function atualizarLinha(req, res) {
  const { id } = req.params;
  const atualizada = linhaService.editar(id, req.body);
  
  if (!atualizada) {
    return res.status(404).json({ erro: 'Linha não encontrada.' });
  }
  
  res.json({ mensagem: 'Linha atualizada com sucesso!', linha: atualizada });
}

function deletarLinha(req, res) {
  const { id } = req.params;
  const removida = linhaService.apagar(id);

  if (!removida) {
    return res.status(404).json({ erro: 'Linha não encontrada.' });
  }

  res.json({ mensagem: 'Linha apagada com sucesso!', linha: removida });
}

module.exports = { listarLinhas, criarLinha, atualizarLinha, deletarLinha };