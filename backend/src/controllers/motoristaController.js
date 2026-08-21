const motoristaService = require('../services/motoristaService');

function listarMotoristas(req, res) {
  const lista = motoristaService.listar();
  res.json(lista);
}


function criarMotorista(req, res) {
  const novo = motoristaService.adicionar(req.body);
  res.status(201).json({ mensagem: 'Motorista cadastrado com sucesso!', motorista: novo });
}


function atualizarMotorista(req, res) {
  const { id } = req.params;
  const atualizado = motoristaService.editar(id, req.body);
  
  if (!atualizado) {
    return res.status(404).json({ erro: 'Motorista não encontrado.' });
  }
  
  res.json({ mensagem: 'Motorista atualizado com sucesso!', motorista: atualizado });
}


function deletarMotorista(req, res) {
  const { id } = req.params;
  const removido = motoristaService.apagar(id);

  if (!removido) {
    return res.status(404).json({ erro: 'Motorista não encontrado.' });
  }

  res.json({ mensagem: 'Motorista apagado com sucesso!', motorista: removido });
}

module.exports = { listarMotoristas, criarMotorista, atualizarMotorista, deletarMotorista };