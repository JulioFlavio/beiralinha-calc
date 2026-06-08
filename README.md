# Calculadora — Projeto para ensinar Lógica de Programação

Uma calculadora simples feita com **HTML**, **CSS** e **JavaScript**, pensada para ensinar adolescentes.

## Arquivos do projeto

| Arquivo       | Para que serve                                                        |
|---------------|-----------------------------------------------------------------------|
| `index.html`  | A estrutura da página (visor e botões).                               |
| `style.css`   | A aparência (cores, tamanhos, layout).                               |
| `script.js`   | A **lógica** que faz a calculadora funcionar. **(o "cérebro")**      |

## Como usar

Abra o arquivo `index.html` no navegador (dois cliques nele já funciona).

## Para o professor

A ideia é que os alunos construam o `script.js` sozinhos. Para isso:

1. **Apague o arquivo `script.js`** (ou deixe ele em branco).
2. No `index.html` está marcado o ponto onde o script é ligado à página.
3. Peça para os alunos criarem as funções a partir dos botões do HTML.

### Funções que os alunos precisam criar no `script.js`

Cada botão do HTML chama uma função. Os alunos precisam programar estas:

- `digitar(valor)` — adiciona um número ou operador no visor.
- `limpar()` — apaga tudo (botão **C**).
- `apagar()` — apaga o último caractere (botão **←**).
- `calcular()` — faz a conta (botão **=**).
- `atualizarVisor()` — mostra o texto no visor.

### Conceitos de lógica trabalhados

- **Variáveis** — guardar a informação digitada.
- **Funções** — blocos de código que executam uma tarefa.
- **Condições (`if/else`)** — decidir o que fazer (ex: substituir o `0`).
- **Concatenação de texto** — juntar os caracteres digitados.
- **Tratamento de erros (`try/catch`)** — lidar com contas inválidas.
