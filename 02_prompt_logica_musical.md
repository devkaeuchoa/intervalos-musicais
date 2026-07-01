# Prompt 02 — Melhorar a lógica musical

Use este prompt depois que a primeira versão estiver criada.

---

Agora melhore a lógica musical do app.

## Objetivo

Quero que o app deixe de depender apenas de perguntas escritas manualmente e passe a calcular intervalos com base nas notas.

## Requisitos

Implemente no `script.js` uma estrutura para representar notas cromáticas.

Use as notas:

```js
["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
```

Também aceite equivalências enarmônicas simples:

```js
{
  "Db": "C#",
  "Eb": "D#",
  "Gb": "F#",
  "Ab": "G#",
  "Bb": "A#"
}
```

## Funções desejadas

Crie funções para:

1. Normalizar notas enarmônicas.
2. Calcular semitons entre duas notas ascendentes.
3. Contar o número do intervalo pela grafia das letras.
4. Determinar a qualidade do intervalo.
5. Gerar explicação automática.

## Atenção conceitual importante

O nome do intervalo não depende apenas dos semitons.

Exemplo:

- B → F = quinta diminuta
- B → E# = quarta aumentada

Ambos podem ter a mesma distância sonora, mas a grafia determina o número do intervalo.

## Intervalos que o app deve reconhecer

- 2m
- 2M
- 3m
- 3M
- 4J
- 4A
- 5d
- 5J
- 5A
- 6m
- 6M
- 7m
- 7M
- 8J

## Saída esperada

Atualize os arquivos necessários e explique:

- o que mudou;
- como a lógica funciona;
- como adicionar novos níveis depois.
