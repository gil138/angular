let onibus = [
  { id: 1, modelo: 'Marcopolo', placa: 'ABC-1234', numero: '899' },
  { id: 2, modelo: 'Caio Apache', placa: 'XYZ-5678', numero: '123' },
  { id: 3, modelo: 'Neobus Mega', placa: 'LMN-9012', numero: '456' },
  { id: 4, modelo: 'Comil Campione', placa: 'DEF-3456', numero: '789' }
];

function listar() {
  return onibus;
}

function adicionar(dados) {
  const novoId = onibus.length > 0 ? onibus[onibus.length - 1].id + 1 : 1;
  const novoOnibus = { id: novoId, ...dados };
  onibus.push(novoOnibus);
  return novoOnibus;
}

function editar(id, dados) {
  const index = onibus.findIndex(o => o.id == id);
  if (index === -1) return null;
  
  onibus[index] = { id: Number(id), ...dados };
  return onibus[index];
}

function apagar(id) {
  const index = onibus.findIndex(o => o.id == id);
  if (index === -1) return null;

  const onibusRemovido = onibus.splice(index, 1);
  return onibusRemovido[0];
}

module.exports = { listar, adicionar, editar, apagar };