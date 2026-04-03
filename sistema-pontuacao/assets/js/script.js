// Estado da Aplicação
let pontosXP = 0;

// Referências do DOM
const displayXP = document.getElementById('xp-display');
const displayLevel = document.getElementById('level-display');
const barraProgresso = document.getElementById('xp-bar-fill');
const btnGanhar = document.getElementById('btn-ganhar');
const btnPerder = document.getElementById('btn-perder');

/**
 * Atualiza todos os elementos visuais da tela com base no valor de pontosXP
 */
function atualizarInterface() {
    // 1. Atualiza o texto do XP
    displayXP.textContent = pontosXP;

    // 2. Cálculo de Nível (Ex: Ganha 1 nível a cada 100 XP)
    // O +1 garante que o herói comece no nível 1
    const nivelAtual = Math.floor(pontosXP / 100) + 1;
    displayLevel.textContent = nivelAtual;

    // 3. Cálculo da barra de progresso (porcentagem dentro do nível atual)
    const progressoNoNivel = pontosXP % 100;
    barraProgresso.style.width = `${progressoNoNivel}%`;
}

// Evento para Ganhar XP
btnGanhar.addEventListener('click', () => {
    pontosXP += 10;
    atualizarInterface();
});

// Evento para Perder XP
btnPerder.addEventListener('click', () => {
    // Regra de negócio: XP não pode ser negativo
    if (pontosXP >= 5) {
        pontosXP -= 5;
    } else {
        pontosXP = 0;
    }
    atualizarInterface();
});

// Inicialização
atualizarInterface();