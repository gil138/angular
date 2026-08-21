const onibusService = require('../services/onibusService');

// Lista todos os ônibus
function listarOnibus(req, res) {
  const lista = onibusService.listar();
  res.json(lista);
}

// Cria um novo ônibus
function criarOnibus(req, res) {
  const novo = onibusService.adicionar(req.body);
  res.status(201).json({ mensagem: 'Ônibus cadastrado com sucesso!', onibus: novo });
}

// Atualiza um ônibus existente
function atualizarOnibus(req, res) {
  const { id } = req.params;
  const atualizado = onibusService.editar(id, req.body);
  
  if (!atualizado) {
    return res.status(404).json({ erro: 'Ônibus não encontrado.' });
  }
  
  res.json({ mensagem: 'Ônibus atualizado com sucesso!', onibus: atualizado });
}

// Apaga um ônibus
function deletarOnibus(req, res) {
  const { id } = req.params;
  const removido = onibusService.apagar(id);

  if (!removido) {
    return res.status(404).json({ erro: 'Ônibus não encontrado.' });
  }

  res.json({ mensagem: 'Ônibus apagado com sucesso!', onibus: removido });
}

module.exports = { listarOnibus, criarOnibus, atualizarOnibus, deletarOnibus };