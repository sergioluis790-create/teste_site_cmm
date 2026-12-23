

function clickMenu() {
    if (menu.style.display == 'block') {menu.style.display = 'none'}
    else {menu.style.display = 'block'}
}

function error () {
    window.alert('Estará Disponivel Brevemente')
 }

let count = 1;
document.getElementById("radio1").checked = true;

// 1. Guardamos o temporizador numa variável para o podermos controlar
let timer = setInterval(nextImage, 3000);

function nextImage() {
    count++;
    if (count > 4) {
        count = 1;
    }
    document.getElementById("radio" + count).checked = true;
}

// 2. Adicionamos um ouvinte de eventos a cada um dos 4 botões de rádio
for (let i = 1; i <= 4; i++) {
    document.getElementById("radio" + i).addEventListener("change", function() {
        // Atualiza o contador para o slide que o utilizador escolheu
        count = i;
        
        // Para o temporizador atual e começa um novo de 3 segundos
        clearInterval(timer);
        timer = setInterval(nextImage, 3000);
    });
}

const texto = document.getElementById('texto');
const botao = document.getElementById('btnToggle');

botao.addEventListener('click', () => {
  texto.classList.toggle('expandido');

  if (texto.classList.contains('expandido')) {
    botao.textContent = 'Voltar';}
  else { botao.textContent = 'Ler mais';}
});

const texto1 = document.getElementById('texto1');
const botao1 = document.getElementById('btnToggle1');

botao1.addEventListener('click', () => {
  texto1.classList.toggle('expandido');

  if (texto1.classList.contains('expandido')) {
    botao1.textContent = 'Voltar';}
  else { botao1.textContent = 'Ler mais';}
});