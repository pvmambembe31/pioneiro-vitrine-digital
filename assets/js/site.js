const suporte = document.querySelector('#suporte');
if (suporte) {
  suporte.addEventListener('submit', event => {
    event.preventDefault();
    const dados = new FormData(suporte);
    const mensagem = ['Olá! Preciso de assistência técnica.', 'Motivo: ' + dados.get('motivo'), 'Equipamento: ' + dados.get('modelo'), 'Local: ' + dados.get('local'), 'Relato: ' + dados.get('relato')].join('\n');
    location.assign('https://wa.me/5521970312432?text=' + encodeURIComponent(mensagem));
  });
}
