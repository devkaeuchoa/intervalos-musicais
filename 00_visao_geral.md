# Mini app estático — Treino de intervalos musicais

## Objetivo

Criar um mini app estático para estudar intervalos musicais em formato de quiz incremental.

O app deve ser simples, leve, sem backend e pronto para deploy no GitHub Pages.

## Público

Estudante iniciante/intermediário de teoria musical que quer treinar:

- identificação de intervalos;
- contagem de semitons;
- qualidade dos intervalos;
- relação entre grafia das notas e nome correto do intervalo;
- preparação para formação de acordes.

## Stack sugerida

Usar apenas:

- HTML
- CSS
- JavaScript puro

Sem frameworks, sem build, sem dependências externas obrigatórias.

## Estrutura final esperada

```txt
/
├── index.html
├── style.css
├── script.js
├── README.md
└── prompts/
    ├── 01_prompt_base.md
    ├── 02_prompt_logica_musical.md
    ├── 03_prompt_interface.md
    ├── 04_prompt_refinamento.md
    └── 05_prompt_deploy_github_pages.md
```

## Requisitos principais

O app deve permitir:

1. Exibir uma pergunta de intervalo.
2. Apresentar alternativas de resposta.
3. Validar resposta do usuário.
4. Mostrar explicação curta.
5. Registrar acertos e erros.
6. Avançar automaticamente ou por botão.
7. Separar perguntas por níveis de dificuldade.
8. Ter visual limpo, responsivo e agradável.
9. Rodar diretamente abrindo o `index.html`.
10. Ser publicável no GitHub Pages.

## Níveis sugeridos

### Nível 1 — Intervalos naturais simples

Sem acidentes, apenas notas naturais.

Exemplos:

- C → E
- D → A
- E → C
- G → B

### Nível 2 — Intervalos com acidentes

Inclui sustenidos e bemóis.

Exemplos:

- F# → D
- B → F
- C → Eb
- G → Db

### Nível 3 — Sem alternativas

Usuário precisa digitar a resposta.

Exemplo:

Pergunta: `C → G`
Resposta esperada: `quinta justa`, `5J`, `quinta perfeita`

### Nível 4 — Formação de acordes

Usar intervalos como base para montar tríades e tétrades.

Exemplos:

- Quais notas formam C maior?
- Qual a terça menor de A?
- Qual a quinta justa de F#?

