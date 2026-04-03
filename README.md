# 🎮 RPG Scoring System (XP Manager)

Um sistema dinâmico de pontuação que simula o HUD (Heads-Up Display) de um jogo de RPG. O projeto foca no gerenciamento de variáveis de estado e na atualização síncrona da interface do usuário (UI) via JavaScript.

## 🛠️ Funcionalidades Técnicas

* **Gerenciamento de Estado:** Variável `pontosXP` centraliza o estado da aplicação.
* **Lógica de Progressão:** * Cálculo matemático de nível dinâmico: `Math.floor(xp / 100) + 1`.
  * Cálculo de porcentagem de barra com operador de módulo (`%`).
* **Validação de Dados:** Impedimento de valores negativos de XP através de condicionais.
* **UI/UX:** Feedback visual imediato através de transições CSS na barra de progresso.

## 🚀 Como testar

1. Clone o projeto.
2. Abra o `index.html` no navegador.
3. Utilize os botões para manipular o XP e observe o nível subir a cada 100 pontos acumulados.

👨‍💻 Autor

Desenvolvido por Pedro Budasz.