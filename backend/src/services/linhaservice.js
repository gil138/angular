let linhas = [
  { id: 1, linha: 'linha verde/praça da calu', origem: 'Terminal de onibus', destino: 'linha verde' },
  { id: 2, linha: 'praça kennedy/rodoviaria', origem: 'Terminal de onibus', destino: 'rodoviaria' },
  { id: 3, linha: '2 de julho/centro', origem: 'Terminal de onibus', destino: '2 de julho' },
  { id: 4, linha: 'uneb', origem: 'Terminal de onibus', destino: 'uneb' }
];

function listar() {
  return linhas;
}

function adicionar(dados) {
  const novoId = linhas.length > 0 ? linhas[linhas.length - 1].id + 1 : 1;
  const novaLinha = { id: novoId, ...dados };
  linhas.push(novaLinha);
  return novaLinha;
}

function editar(id, dados) {
  const index = linhas.findIndex(l => l.id == id);
  if (index === -1) return null;
  
  linhas[index] = { id: Number(id), ...dados };
  return linhas[index];
}

function apagar(id) {
  const index = linhas.findIndex(l => l.id == id);
  if (index === -1) return null;

  const linhaRemovida = linhas.splice(index, 1);
  return linhaRemovida[0];
}

module.exports = { listar, adicionar, editar, apagar };