const filtros = document.querySelector('#filtros');
const filtrosExtras = filtros.querySelector('.filtros-extra');
const telaCompacta = matchMedia('(max-width: 650px)');
function ajustarFiltros() {
  filtrosExtras.open = !telaCompacta.matches;
}
ajustarFiltros();
telaCompacta.addEventListener('change', ajustarFiltros);
filtros.addEventListener('submit', event => event.preventDefault());
const lista = document.querySelector('#lista');
const contagem = document.querySelector('#contagem');
const textoBusca = valor => valor.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function elemento(tag, texto, classe) {
  const item = document.createElement(tag);
  if (texto) item.textContent = texto;
  if (classe) item.className = classe;
  return item;
}

function link(texto, destino, classe) {
  const item = elemento('a', texto, classe);
  item.href = destino;
  return item;
}

const janela = document.querySelector('#ficha-produto');
const conteudo = document.querySelector('#conteudo-ficha');
janela.querySelector('.fechar').addEventListener('click', () => janela.close());
janela.addEventListener('click', event => {
  if (event.target === janela) janela.close();
});

function fotoProduto(p) {
  const foto = elemento('img');
  foto.alt = p.marca + ' ' + p.modelo;
  foto.loading = 'lazy';
  foto.addEventListener('error', () => {
    foto.replaceWith(elemento('p', 'Foto indisponível. Consulte a referência na ficha.', 'photo-error'));
  });
  foto.src = p.imagem;
  return foto;
}

function criarFicha(p) {
  const ficha = elemento('button', '', 'equip cartao-produto');
  ficha.type = 'button';
  ficha.id = p.id;
  ficha.setAttribute('aria-haspopup', 'dialog');
  const capacidade = p.limite ? 'Até ' + p.limite + (p.limite === 1 ? ' consultório' : ' consultórios') : 'Dimensionamento sob consulta';
  const abrir = elemento('span', 'Ver ficha e condições', 'expand');
  ficha.append(fotoProduto(p), elemento('small', p.marca + ' / ' + p.linha), elemento('strong', p.modelo), elemento('span', capacidade, 'cap'), abrir);
  ficha.addEventListener('click', () => abrirFicha(p));
  return ficha;
}

function abrirFicha(p) {
  const titulo = elemento('h2', p.modelo);
  titulo.id = 'titulo-produto';
  const dados = elemento('div', '', 'specs');
  const especificacoes = elemento('dl');
  for (const [nome, valor] of Object.entries(p.ficha)) {
    const campo = elemento('div');
    campo.append(elemento('dt', nome), elemento('dd', valor));
    especificacoes.append(campo);
  }
  const fontes = elemento('div', '', 'links');
  fontes.append(link('Ler referência técnica', p.fonte.startsWith('https://') ? 'referencia.html?modelo=' + encodeURIComponent(p.id) : p.fonte));
  if (p.id === 'evo7') fontes.append(link('Condições da campanha EVO 7', 'evo7.html'));
  const mensagem = 'Olá! Vi o modelo ' + p.marca + ' ' + p.modelo + ' no catálogo da Pioneiro. Podem confirmar a disponibilidade e a capacidade para minha clínica?';
  dados.append(elemento('h3', 'Capacidade de atendimento'), elemento('p', p.indicacao), especificacoes, fontes, link('Consultar este modelo', 'https://wa.me/5521970312432?text=' + encodeURIComponent(mensagem), 'button'));
  conteudo.replaceChildren(elemento('small', p.marca + ' / ' + p.linha), titulo, fotoProduto(p), dados);
  janela.showModal();
  janela.scrollTop = 0;
}

function atualizar() {
  const valores = new FormData(filtros);
  const busca = textoBusca(valores.get('busca')).trim();
  const salas = valores.get('salas');
  const resultados = produtos.filter(p => {
    const termos = [p.modelo, p.linha, p.marca, p.id, p.linha === 'Bombas de vácuo' ? 'bomba' : 'compressor compressores'].join(' ');
    const atende = !salas || (salas === 'consulta' ? p.limite === null : p.limite >= Number(salas));
    return atende && (!valores.get('marca') || p.marca === valores.get('marca')) &&
      (!valores.get('linha') || p.linha === valores.get('linha')) &&
      busca.split(/\s+/).every(palavra => textoBusca(termos).includes(palavra));
  });
  lista.replaceChildren(...resultados.map(criarFicha));
  contagem.textContent = resultados.length === 0 ? 'Nenhum modelo encontrado. Ajuste os filtros ou limpe a busca.' : resultados.length + (resultados.length === 1 ? ' modelo encontrado' : ' modelos encontrados');
}
filtros.addEventListener('input', atualizar);
filtros.addEventListener('reset', () => requestAnimationFrame(atualizar));
atualizar();
