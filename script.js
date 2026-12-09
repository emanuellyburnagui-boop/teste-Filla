const botoes = document.querySelectorAll('.aba');
const paineis = document.querySelectorAll('.painel');

botoes.forEach((botao) => {
  botao.addEventListener('click', () => {
    botoes.forEach((b) => b.classList.remove('ativa'));
    paineis.forEach((p) => p.classList.remove('ativo'));

    botao.classList.add('ativa');
    document.getElementById(botao.dataset.alvo).classList.add('ativo');
  });
});
