# Prompt 01 — Criar a primeira versão do mini app

Use este prompt no Claude.

---

Você é um desenvolvedor front-end experiente e também entende teoria musical básica.

Crie um mini app estático para treino de intervalos musicais.

## Objetivo do app

O usuário deve praticar identificação de intervalos musicais em formato de quiz.

## Stack obrigatória

Use apenas:

- HTML
- CSS
- JavaScript puro

Não use React, Vue, Angular, TypeScript, Tailwind, bibliotecas externas ou build tools.

## Arquivos esperados

Gere o conteúdo completo dos seguintes arquivos:

- `index.html`
- `style.css`
- `script.js`
- `README.md`

## Funcionalidades da primeira versão

O app deve ter:

1. Título: “Treino de Intervalos Musicais”
2. Uma pergunta por vez.
3. Alternativas de múltipla escolha.
4. Botão para responder.
5. Feedback visual de acerto ou erro.
6. Explicação curta após a resposta.
7. Botão “Próxima questão”.
8. Contador de acertos.
9. Contador de questões respondidas.
10. Botão “Reiniciar treino”.

## Conteúdo inicial

Crie uma lista inicial de pelo menos 20 perguntas.

Cada pergunta deve conter:

- nota inicial;
- nota final;
- alternativas;
- resposta correta;
- explicação curta.

Exemplo de objeto:

```js
{
  start: "C",
  end: "E",
  options: ["Segunda maior", "Terça maior", "Terça menor", "Quarta justa"],
  answer: "Terça maior",
  explanation: "C até E é uma terça porque passa pelas letras C-D-E. São 4 semitons, então é uma terça maior."
}
```

## Estilo visual

O visual deve ser:

- limpo;
- responsivo;
- amigável;
- confortável para estudar;
- bom em celular.

Use cards, botões grandes e boa hierarquia visual.

## Regras importantes

- O app deve funcionar localmente apenas abrindo o `index.html`.
- Todo o código deve ser comentado de forma útil, sem excesso.
- Evite soluções complexas.
- Priorize clareza.
- O JavaScript deve ser fácil de editar depois.

Ao final, explique rapidamente como salvar os arquivos e testar localmente.
