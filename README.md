# Treino de Intervalos Musicais

Mini app estático para estudar intervalos musicais em formato de quiz. Sem backend, sem build, sem dependências.

## Funcionalidades

- **4 níveis de dificuldade**
  - Nível 1: Notas naturais (sem acidentes)
  - Nível 2: Com sustenidos e bemóis
  - Nível 3: Sem alternativas — você digita o nome do intervalo
  - Nível 4: Formação de acordes (tríades)
- Quiz com 10 questões por sessão, selecionadas aleatoriamente
- Feedback imediato com explicação didática após cada resposta
- Barra de progresso da sessão
- Pontuação final com recomendação de estudo
- Interface responsiva (celular e desktop)
- Navegação por teclado (Enter para confirmar no nível 3)

## Como rodar localmente

Abra o arquivo `index.html` diretamente no navegador. Não é necessário servidor.

```
# No terminal:
xdg-open index.html     # Linux
open index.html          # macOS
start index.html         # Windows
```

## Estrutura de arquivos

```
/
├── index.html     — Estrutura HTML das 3 telas (início, quiz, resultados)
├── style.css      — Estilos com variáveis CSS, responsividade e temas de feedback
├── script.js      — Lógica musical, banco de questões e controle do quiz
└── README.md
```

## Como publicar no GitHub Pages

1. Crie um repositório público no GitHub.
2. Faça upload dos arquivos (`index.html`, `style.css`, `script.js`, `README.md`).
3. Vá em **Settings → Pages**.
4. Em **Source**, selecione a branch `main` e a pasta `/ (root)`.
5. Aguarde alguns minutos — a URL aparecerá no topo da página de configurações.

### Se a página não carregar

- Verifique se o repositório é **público**.
- Confirme que o `index.html` está na raiz (não dentro de uma pasta).
- Aguarde até 5 minutos após ativar o Pages.

### Para atualizar o app

Edite os arquivos localmente e faça um novo commit/push. O Pages atualiza automaticamente.

## Como adicionar novas questões

No `script.js`, localize o objeto `QUESTIONS` e adicione itens ao array do nível desejado:

```js
{ from: "A", to: "F", answer: "Sexta menor",
  options: ["Quinta justa", "Sexta menor", "Sexta maior", "Sétima menor"],
  explanation: "A→B→C→D→E→F: 6 letras = sexta. 8 semitons = <strong>sexta menor</strong>." }
```

Para o nível 4 (acordes), use o campo `prompt` no lugar de `from`/`to`:

```js
{ prompt: "Quais notas formam o acorde de <strong>Si maior</strong> (B)?",
  answer: "B – D# – F#",
  options: ["B – D# – F#", "B – D – F#", "B – D# – F", "B – Eb – F#"],
  explanation: "<strong>B maior</strong> = B + D# (terça maior) + F# (quinta justa)." }
```

## Próximos passos possíveis

- Nível 5: Inversões de acordes
- Modo "flashcard" sem limite de questões
- Histórico de acertos salvo no `localStorage`
- Áudio: tocar os intervalos usando Web Audio API
- Modo escuro
