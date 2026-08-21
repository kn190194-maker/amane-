const btnYes = document.getElementById('btn-yes');
const btnNo = document.getElementById('btn-no');
const questionScreen = document.getElementById('question');
const answerScreen = document.getElementById('answer');

// Função para mover o botão "Não" de forma aleatória sem sair da tela
function moveButton() {
  const padding = 20;
  const maxX = window.innerWidth - btnNo.offsetWidth - padding;
  const maxY = window.innerHeight - btnNo.offsetHeight - padding;

  const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
  const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

  btnNo.style.position = 'fixed';
  btnNo.style.left = `${randomX}px`;
  btnNo.style.top = `${randomY}px`;
}

// Eventos para fugir no computador (mouseover) e no celular (touchstart)
btnNo.addEventListener('mouseover', moveButton);
btnNo.addEventListener('touchstart', (e) => {
  e.preventDefault();
  moveButton();
});

// Ao clicar em "Sim", troca a tela para a mensagem final
btnYes.addEventListener('click', () => {
  questionScreen.style.display = 'none';
  answerScreen.style.display = 'block';
  setTimeout(() => {
    answerScreen.style.opacity = '1';
  }, 50);
});