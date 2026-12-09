# Mini-Jogo: FSM + IA Diretora

Mini-jogo em **JavaScript (ES Modules)** e **HTML5 Canvas** para a disciplina de *Inteligência Computacional Aplicada a Jogos I* (SMD/UFC).

## 1. Conceitos da Disciplina Implementados

1. **Máquina de Estados Finitos — FSM:**
   - Implementada em `src/ai/fsm.js` (`EnemyFSM`) com dois estados:
     - `CHASE`: o inimigo (bola vermelha) persegue o jogador.
     - `FLEE`: ao coletar uma bola de poder (laranja), o inimigo fica azul e foge por 5 segundos antes de retornar para `CHASE`.
2. **IA Diretora:**
   - Implementada em `src/ai/director.js` (`AIDirector`).
   - Controla dinamicamente o ritmo da partida alternando entre três fases:
     - `CALMO`: inimigo em tamanho e velocidade padrão.
     - `INTENSO`: o inimigo cresce e fica mais rápido quando o jogador pontua 40 pontos ou mais ou após 8s.
     - `PAUSA`: após 10s da fase intensa, o inimigo diminui e desacelera por 5s para o jogador 'respirar' antes de recomeçar o ciclo.

## 2. Documentação

### 2.a. Conceitos de Engenharia de Software Utilizados
- **Baixo Acoplamento:** a lógica de IA (`src/ai/`) não depende de nada do navegador (`document`, `window` ou `<canvas>`), enquanto a interface (`renderer.js` e `main.js`) apenas consome os métodos públicos dessas classes, permitindo testar tudo no Node.js.
- **Responsabilidade Única (SRP):** cada arquivo cuida de um assunto específico (`fsm.js` controla os estados do inimigo, `director.js` controla o ritmo da partida, `renderer.js` desenha no Canvas e `main.js` gerencia o loop e o teclado).
- **Parametrização (Configuração separada da lógica):** no `director.js`, os valores de tamanho e velocidade de cada fase ficam agrupados no objeto `PHASE_SETTINGS`, permitindo ajustar a dificuldade sem alterar as regras de troca de fase.

### 2.b. Testes Realizados
Testes unitários automatizados com **Jest** (`tests/*.test.js`):
- `tests/fsm.test.js`: valida estado inicial `CHASE`, troca para `FLEE` ao pegar a bolinha laranja e retorno automático para `CHASE` após o tempo expirar.
- `tests/director.test.js`: valida fase inicial `CALMO`, subida para `INTENSO` conforme a pontuação estiver maior ou igual a 40 e o ciclo de `INTENSO` → `PAUSA` → `CALMO`.

### 2.c. Justificativa da Tecnologia e Alternativas
- **Escolha:** JavaScript (ES Modules) + HTML5 Canvas + **Jest**. Roda direto no navegador sem necessidade de build complexo e usa Jest para testes unitários. Stack que já conheço por trabalhar há alguns anos com desenvolvimento web.
- **Alternativas:** **p5.js** (facilita o desenho 2D na web, mas adiciona uma biblioteca externa para algo que o Canvas nativo resolve em poucas linhas), **Processing** (ótimo para protótipos visuais, mas exige instalar a IDE/ambiente Java localmente para executar) ou **Godot** (motor completo com setup maior que o necessário para o escopo).

## 3. Como Executar

- **Testes automatizados (Node.js 18+):**
  ```bash
  npm install
  npm test
  ```
- **Abrir o jogo no navegador:** sirva a pasta com um servidor HTTP local simples (ex.: `python -m http.server 8000` ou Live Server do VS Code) e acesse `http://localhost:8000`.
