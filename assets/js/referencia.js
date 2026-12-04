const id = new URLSearchParams(location.search).get('modelo');
const produto = produtos.find(item => item.id === id);
if (produto && produto.fonte.startsWith('https://')) {
  const titulo = produto.marca + ' ' + produto.modelo;
  document.title = titulo + ' | Referência técnica Pioneiro';
  document.querySelector('#modelo').textContent = titulo;
  document.querySelector('#linha').textContent = produto.linha;
  document.querySelector('#indicacao').textContent = produto.indicacao;
  const valores = document.querySelector('#valores');
  for (const [nome, valor] of Object.entries(produto.ficha)) {
    const linha = valores.insertRow();
    const rotulo = document.createElement('th');
    rotulo.scope = 'row';
    rotulo.textContent = nome;
    linha.append(rotulo);
    linha.insertCell().textContent = valor;
  }
  document.querySelector('#manual').href = produto.fonte;
  document.querySelector('#dados').hidden = false;
} else if (produto) {
  location.replace(produto.fonte);
} else {
  document.querySelector('#modelo').textContent = 'Modelo não encontrado';
}
