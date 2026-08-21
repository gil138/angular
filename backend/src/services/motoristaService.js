let motoristas = [
  { id: 1, nome: 'Mateus de paula', matricula: 'COD123' },
  { id: 2, nome: 'Dsordes moreira', matricula: 'COD456' },
  { id: 3, nome: 'Luciano Bastos', matricula: 'COD123' },
  { id: 4, nome: 'Gilberlan Martins', matricula: 'COD789' }
];

 
function listar() {
  return motoristas;
}


function adicionar(dados) {
  const novoId = motoristas.length > 0 ? motoristas[motoristas.length - 1].id + 1 : 1;
  const novoMotorista = { id: novoId, ...dados };
  motoristas.push(novoMotorista);
  return novoMotorista;
}


function editar(id, dados) {
  const index = motoristas.findIndex(m => m.id == id);
  if (index === -1) return null;
  
  motoristas[index] = { id: Number(id), ...dados };
  return motoristas[index];
}


function apagar(id) {
  const index = motoristas.findIndex(m => m.id == id);
  if (index === -1) return null;

  const motoristaRemovido = motoristas.splice(index, 1);
  return motoristaRemovido[0];
}

module.exports = { listar, adicionar, editar, apagar };