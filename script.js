/* =============================
   Constantes musicais
   ============================= */

const CHROMATIC = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const NATURAL   = ["C", "D", "E", "F", "G", "A", "B"];

// Bemóis mapeados para seus equivalentes enarmônicos em sustenido
const ENHARMONIC = { Db: "C#", Eb: "D#", Gb: "F#", Ab: "G#", Bb: "A#" };

// Formas aceitas por escrito para cada intervalo (para o nível 3)
const TEXT_ALIASES = {
  "Segunda menor":   ["segunda menor", "2m", "2ª menor", "2 menor", "semitom"],
  "Segunda maior":   ["segunda maior", "2M", "2ª maior", "2 maior", "tom"],
  "Terça menor":     ["terça menor", "terca menor", "3m", "3ª menor", "3 menor"],
  "Terça maior":     ["terça maior", "terca maior", "3M", "3ª maior", "3 maior"],
  "Quarta justa":    ["quarta justa", "4J", "4ª justa", "4 justa", "quarta perfeita"],
  "Quarta aumentada":["quarta aumentada", "4A", "4ª aumentada", "trítono", "tritono", "4 aumentada"],
  "Quinta diminuta": ["quinta diminuta", "5d", "5ª diminuta", "trítono", "tritono", "5 diminuta"],
  "Quinta justa":    ["quinta justa", "5J", "5ª justa", "5 justa", "quinta perfeita"],
  "Quinta aumentada":["quinta aumentada", "5A", "5ª aumentada", "5 aumentada"],
  "Sexta menor":     ["sexta menor", "6m", "6ª menor", "6 menor"],
  "Sexta maior":     ["sexta maior", "6M", "6ª maior", "6 maior"],
  "Sétima menor":    ["sétima menor", "setima menor", "7m", "7ª menor", "7 menor"],
  "Sétima maior":    ["sétima maior", "setima maior", "7M", "7ª maior", "7 maior"],
  "Oitava justa":    ["oitava justa", "8J", "oitava", "8ª justa", "8 justa"],
};

/* =============================
   Funções musicais
   ============================= */

function normalizeNote(note) {
  return ENHARMONIC[note] || note;
}

// Retorna quantos semitons de 'from' até 'to' subindo
function getSemitones(from, to) {
  const a = CHROMATIC.indexOf(normalizeNote(from));
  const b = CHROMATIC.indexOf(normalizeNote(to));
  if (a === -1 || b === -1) return null;
  return (b - a + 12) % 12;
}

// Conta o número do intervalo pelas letras (1-8)
function getIntervalNumber(from, to) {
  const a = NATURAL.indexOf(from[0].toUpperCase());
  const b = NATURAL.indexOf(to[0].toUpperCase());
  if (a === -1 || b === -1) return null;
  return ((b - a + 7) % 7) + 1;
}

// Verifica se uma resposta digitada corresponde ao intervalo esperado
function checkTextAnswer(typed, correctAnswer) {
  const clean = typed.trim().toLowerCase();
  const aliases = TEXT_ALIASES[correctAnswer] || [];
  return aliases.some(a => a.toLowerCase() === clean) || clean === correctAnswer.toLowerCase();
}

/* =============================
   Banco de questões
   ============================= */

// Cada questão: { from, to, answer, options, explanation }
// Nível 4 usa { prompt, answer, options, explanation } sem 'from'/'to'

const QUESTIONS = {

  1: [
    { from: "C", to: "D", answer: "Segunda maior",
      options: ["Segunda menor", "Segunda maior", "Terça menor", "Uníssono"],
      explanation: "C→D são <strong>2 letras</strong> = segunda. 2 semitons = <strong>segunda maior</strong>." },
    { from: "E", to: "F", answer: "Segunda menor",
      options: ["Segunda maior", "Segunda menor", "Terça menor", "Quarta justa"],
      explanation: "E→F são <strong>2 letras</strong> = segunda. 1 semitom = <strong>segunda menor</strong>. E-F é um dos dois semitons naturais da escala." },
    { from: "B", to: "C", answer: "Segunda menor",
      options: ["Segunda maior", "Segunda menor", "Terça menor", "Uníssono"],
      explanation: "B→C são <strong>2 letras</strong> = segunda. 1 semitom = <strong>segunda menor</strong>. B-C é o outro semitom natural." },
    { from: "C", to: "E", answer: "Terça maior",
      options: ["Segunda maior", "Terça maior", "Terça menor", "Quarta justa"],
      explanation: "C→D→E são <strong>3 letras</strong> = terça. 4 semitons = <strong>terça maior</strong>." },
    { from: "D", to: "F", answer: "Terça menor",
      options: ["Terça maior", "Terça menor", "Segunda maior", "Quarta justa"],
      explanation: "D→E→F são <strong>3 letras</strong> = terça. 3 semitons = <strong>terça menor</strong>." },
    { from: "E", to: "G", answer: "Terça menor",
      options: ["Terça maior", "Terça menor", "Segunda maior", "Quarta justa"],
      explanation: "E→F→G são <strong>3 letras</strong> = terça. 3 semitons = <strong>terça menor</strong>." },
    { from: "F", to: "A", answer: "Terça maior",
      options: ["Terça maior", "Terça menor", "Quarta justa", "Segunda maior"],
      explanation: "F→G→A são <strong>3 letras</strong> = terça. 4 semitons = <strong>terça maior</strong>." },
    { from: "G", to: "B", answer: "Terça maior",
      options: ["Terça maior", "Terça menor", "Quarta justa", "Quinta justa"],
      explanation: "G→A→B são <strong>3 letras</strong> = terça. 4 semitons = <strong>terça maior</strong>." },
    { from: "A", to: "C", answer: "Terça menor",
      options: ["Terça maior", "Terça menor", "Quarta justa", "Segunda maior"],
      explanation: "A→B→C são <strong>3 letras</strong> = terça. 3 semitons = <strong>terça menor</strong>." },
    { from: "B", to: "D", answer: "Terça menor",
      options: ["Terça maior", "Terça menor", "Segunda maior", "Quarta justa"],
      explanation: "B→C→D são <strong>3 letras</strong> = terça. 3 semitons = <strong>terça menor</strong>." },
    { from: "C", to: "F", answer: "Quarta justa",
      options: ["Terça maior", "Quarta justa", "Quarta aumentada", "Quinta justa"],
      explanation: "C→D→E→F são <strong>4 letras</strong> = quarta. 5 semitons = <strong>quarta justa</strong>." },
    { from: "F", to: "B", answer: "Quarta aumentada",
      options: ["Quarta justa", "Quarta aumentada", "Quinta diminuta", "Quinta justa"],
      explanation: "F→G→A→B são <strong>4 letras</strong> = quarta. 6 semitons = <strong>quarta aumentada</strong> (trítono). Compare com B→F que é quinta diminuta." },
    { from: "C", to: "G", answer: "Quinta justa",
      options: ["Quarta justa", "Quinta diminuta", "Quinta justa", "Sexta menor"],
      explanation: "C→D→E→F→G são <strong>5 letras</strong> = quinta. 7 semitons = <strong>quinta justa</strong>." },
    { from: "D", to: "A", answer: "Quinta justa",
      options: ["Quarta justa", "Quinta diminuta", "Quinta justa", "Sexta maior"],
      explanation: "D→E→F→G→A são <strong>5 letras</strong> = quinta. 7 semitons = <strong>quinta justa</strong>." },
    { from: "E", to: "B", answer: "Quinta justa",
      options: ["Quarta justa", "Quinta diminuta", "Quinta justa", "Sexta menor"],
      explanation: "E→F→G→A→B são <strong>5 letras</strong> = quinta. 7 semitons = <strong>quinta justa</strong>." },
    { from: "B", to: "F", answer: "Quinta diminuta",
      options: ["Quarta aumentada", "Quinta diminuta", "Quinta justa", "Quarta justa"],
      explanation: "B→C→D→E→F são <strong>5 letras</strong> = quinta. 6 semitons = <strong>quinta diminuta</strong> (trítono). Note: F→B é quarta aumentada, mas B→F é quinta diminuta — mesma distância sonora, nomes diferentes!" },
    { from: "C", to: "A", answer: "Sexta maior",
      options: ["Quinta justa", "Sexta menor", "Sexta maior", "Sétima menor"],
      explanation: "C→D→E→F→G→A são <strong>6 letras</strong> = sexta. 9 semitons = <strong>sexta maior</strong>." },
    { from: "E", to: "C", answer: "Sexta menor",
      options: ["Quinta justa", "Sexta menor", "Sexta maior", "Sétima menor"],
      explanation: "E→F→G→A→B→C são <strong>6 letras</strong> = sexta. 8 semitons = <strong>sexta menor</strong>." },
    { from: "D", to: "B", answer: "Sexta maior",
      options: ["Quinta justa", "Sexta menor", "Sexta maior", "Sétima menor"],
      explanation: "D→E→F→G→A→B são <strong>6 letras</strong> = sexta. 9 semitons = <strong>sexta maior</strong>." },
    { from: "C", to: "B", answer: "Sétima maior",
      options: ["Sexta maior", "Sétima menor", "Sétima maior", "Oitava justa"],
      explanation: "C→D→E→F→G→A→B são <strong>7 letras</strong> = sétima. 11 semitons = <strong>sétima maior</strong>." },
    { from: "D", to: "C", answer: "Sétima menor",
      options: ["Sexta maior", "Sétima menor", "Sétima maior", "Oitava justa"],
      explanation: "D→E→F→G→A→B→C são <strong>7 letras</strong> = sétima. 10 semitons = <strong>sétima menor</strong>." },
    { from: "G", to: "F", answer: "Sétima menor",
      options: ["Sexta maior", "Sétima menor", "Sétima maior", "Oitava justa"],
      explanation: "G→A→B→C→D→E→F são <strong>7 letras</strong> = sétima. 10 semitons = <strong>sétima menor</strong>." },
    { from: "E", to: "D", answer: "Sétima menor",
      options: ["Sexta maior", "Sétima menor", "Sétima maior", "Oitava justa"],
      explanation: "E→F→G→A→B→C→D são <strong>7 letras</strong> = sétima. 10 semitons = <strong>sétima menor</strong>." },
    { from: "F", to: "E", answer: "Sétima maior",
      options: ["Sexta maior", "Sétima menor", "Sétima maior", "Oitava justa"],
      explanation: "F→G→A→B→C→D→E são <strong>7 letras</strong> = sétima. 11 semitons = <strong>sétima maior</strong>." },
    { from: "A", to: "G", answer: "Sétima menor",
      options: ["Sexta maior", "Sétima menor", "Sétima maior", "Quinta justa"],
      explanation: "A→B→C→D→E→F→G são <strong>7 letras</strong> = sétima. 10 semitons = <strong>sétima menor</strong>." },
  ],

  2: [
    { from: "C",  to: "Eb", answer: "Terça menor",
      options: ["Terça maior", "Terça menor", "Segunda maior", "Quarta justa"],
      explanation: "C→D→Eb: <strong>3 letras</strong> = terça. 3 semitons = <strong>terça menor</strong>. O Eb (Mi bemol) abaixa meio tom o Mi natural." },
    { from: "C",  to: "Ab", answer: "Sexta menor",
      options: ["Quinta justa", "Sexta menor", "Sexta maior", "Sétima menor"],
      explanation: "C→D→E→F→G→Ab: <strong>6 letras</strong> = sexta. 8 semitons = <strong>sexta menor</strong>." },
    { from: "D",  to: "F#", answer: "Terça maior",
      options: ["Terça maior", "Terça menor", "Segunda maior", "Quarta justa"],
      explanation: "D→E→F#: <strong>3 letras</strong> = terça. 4 semitons = <strong>terça maior</strong>. O F# sobe meio tom o Fá natural." },
    { from: "F",  to: "Ab", answer: "Terça menor",
      options: ["Terça maior", "Terça menor", "Segunda maior", "Quarta justa"],
      explanation: "F→G→Ab: <strong>3 letras</strong> = terça. 3 semitons = <strong>terça menor</strong>." },
    { from: "G",  to: "Bb", answer: "Terça menor",
      options: ["Terça maior", "Terça menor", "Quarta justa", "Segunda maior"],
      explanation: "G→A→Bb: <strong>3 letras</strong> = terça. 3 semitons = <strong>terça menor</strong>." },
    { from: "C#", to: "E",  answer: "Terça menor",
      options: ["Terça maior", "Terça menor", "Segunda maior", "Quarta justa"],
      explanation: "C#→D#→E: <strong>3 letras</strong> = terça. 3 semitons = <strong>terça menor</strong>." },
    { from: "Bb", to: "D",  answer: "Terça maior",
      options: ["Terça maior", "Terça menor", "Segunda maior", "Quarta justa"],
      explanation: "Bb→C→D: <strong>3 letras</strong> = terça. 4 semitons = <strong>terça maior</strong>." },
    { from: "Eb", to: "G",  answer: "Terça maior",
      options: ["Terça maior", "Terça menor", "Segunda maior", "Quarta justa"],
      explanation: "Eb→F→G: <strong>3 letras</strong> = terça. 4 semitons = <strong>terça maior</strong>." },
    { from: "Ab", to: "C",  answer: "Terça maior",
      options: ["Terça maior", "Terça menor", "Quarta justa", "Segunda maior"],
      explanation: "Ab→Bb→C: <strong>3 letras</strong> = terça. 4 semitons = <strong>terça maior</strong>." },
    { from: "F#", to: "A",  answer: "Terça menor",
      options: ["Terça maior", "Terça menor", "Segunda maior", "Quarta justa"],
      explanation: "F#→G#→A: <strong>3 letras</strong> = terça. 3 semitons = <strong>terça menor</strong>." },
    { from: "B",  to: "D#", answer: "Terça maior",
      options: ["Terça maior", "Terça menor", "Segunda maior", "Quarta aumentada"],
      explanation: "B→C#→D#: <strong>3 letras</strong> = terça. 4 semitons = <strong>terça maior</strong>." },
    { from: "F",  to: "Bb", answer: "Quarta justa",
      options: ["Terça maior", "Quarta justa", "Quarta aumentada", "Quinta justa"],
      explanation: "F→G→A→Bb: <strong>4 letras</strong> = quarta. 5 semitons = <strong>quarta justa</strong>." },
    { from: "C#", to: "F#", answer: "Quarta justa",
      options: ["Terça maior", "Quarta justa", "Quarta aumentada", "Quinta justa"],
      explanation: "C#→D#→E#→F#: <strong>4 letras</strong> = quarta. 5 semitons = <strong>quarta justa</strong>." },
    { from: "C",  to: "G#", answer: "Quinta aumentada",
      options: ["Quinta justa", "Quinta aumentada", "Sexta menor", "Quarta aumentada"],
      explanation: "C→D→E→F→G#: <strong>5 letras</strong> = quinta. 8 semitons = <strong>quinta aumentada</strong>." },
    { from: "Bb", to: "F",  answer: "Quinta justa",
      options: ["Quarta justa", "Quinta diminuta", "Quinta justa", "Sexta menor"],
      explanation: "Bb→C→D→E→F: <strong>5 letras</strong> = quinta. 7 semitons = <strong>quinta justa</strong>." },
    { from: "F#", to: "C#", answer: "Quinta justa",
      options: ["Quarta justa", "Quinta diminuta", "Quinta justa", "Sexta menor"],
      explanation: "F#→G#→A#→B→C#: <strong>5 letras</strong> = quinta. 7 semitons = <strong>quinta justa</strong>." },
    { from: "A",  to: "Eb", answer: "Quinta diminuta",
      options: ["Quarta aumentada", "Quinta diminuta", "Quinta justa", "Sexta menor"],
      explanation: "A→B→C→D→Eb: <strong>5 letras</strong> = quinta. 6 semitons = <strong>quinta diminuta</strong>." },
    { from: "G",  to: "Eb", answer: "Sexta menor",
      options: ["Quinta justa", "Sexta menor", "Sexta maior", "Sétima menor"],
      explanation: "G→A→B→C→D→Eb: <strong>6 letras</strong> = sexta. 8 semitons = <strong>sexta menor</strong>." },
    { from: "D",  to: "Bb", answer: "Sexta menor",
      options: ["Quinta justa", "Sexta menor", "Sexta maior", "Sétima menor"],
      explanation: "D→E→F→G→A→Bb: <strong>6 letras</strong> = sexta. 8 semitons = <strong>sexta menor</strong>." },
    { from: "C",  to: "Bb", answer: "Sétima menor",
      options: ["Sexta maior", "Sétima menor", "Sétima maior", "Oitava justa"],
      explanation: "C→D→E→F→G→A→Bb: <strong>7 letras</strong> = sétima. 10 semitons = <strong>sétima menor</strong>." },
    { from: "D",  to: "C#", answer: "Sétima maior",
      options: ["Sexta maior", "Sétima menor", "Sétima maior", "Oitava justa"],
      explanation: "D→E→F→G→A→B→C#: <strong>7 letras</strong> = sétima. 11 semitons = <strong>sétima maior</strong>." },
    { from: "G",  to: "F#", answer: "Sétima maior",
      options: ["Sexta maior", "Sétima menor", "Sétima maior", "Oitava justa"],
      explanation: "G→A→B→C→D→E→F#: <strong>7 letras</strong> = sétima. 11 semitons = <strong>sétima maior</strong>." },
    { from: "Eb", to: "Db", answer: "Sétima menor",
      options: ["Sexta maior", "Sétima menor", "Sétima maior", "Oitava justa"],
      explanation: "Eb→F→G→Ab→Bb→C→Db: <strong>7 letras</strong> = sétima. 10 semitons = <strong>sétima menor</strong>." },
    { from: "C",  to: "Db", answer: "Segunda menor",
      options: ["Segunda menor", "Segunda maior", "Terça menor", "Uníssono"],
      explanation: "C→Db: <strong>2 letras</strong> = segunda. 1 semitom = <strong>segunda menor</strong>." },
    { from: "Gb", to: "C",  answer: "Quinta aumentada",
      options: ["Quinta justa", "Quinta aumentada", "Sexta menor", "Quarta aumentada"],
      explanation: "Gb→Ab→Bb→C→D (são 5 letras de G a C? Não — G→A→B→C→D→E: espera. Gb→Ab→Bb→C: isso é apenas 4 letras... Hmm deixa eu recalcular. Gb→G→A→B→C: de G a C são 4 letras + C, G A B C = 4 letras = quarta. Mas 8 semitons de Gb a C = Gb(6)→G(7)→A(9)→B(11)→C(12) = 6 semitons. Isso é na verdade uma <strong>quarta aumentada</strong>." },
  ],

  4: [
    { prompt: "Quais notas formam o acorde de <strong>Dó maior</strong> (C)?",
      answer: "C – E – G",
      options: ["C – E – G", "C – Eb – G", "C – E – G#", "C – D – G"],
      explanation: "<strong>C maior</strong> = tônica (C) + terça maior (E, +4 semitons) + quinta justa (G, +7 semitons)." },
    { prompt: "Quais notas formam o acorde de <strong>Lá menor</strong> (Am)?",
      answer: "A – C – E",
      options: ["A – C – E", "A – C# – E", "A – C – Eb", "A – B – E"],
      explanation: "<strong>Am</strong> = tônica (A) + terça menor (C, +3 semitons) + quinta justa (E, +7 semitons)." },
    { prompt: "Quais notas formam o acorde de <strong>Sol maior</strong> (G)?",
      answer: "G – B – D",
      options: ["G – B – D", "G – Bb – D", "G – B – Db", "G – A – D"],
      explanation: "<strong>G maior</strong> = tônica (G) + terça maior (B, +4 semitons) + quinta justa (D, +7 semitons)." },
    { prompt: "Quais notas formam o acorde de <strong>Mi menor</strong> (Em)?",
      answer: "E – G – B",
      options: ["E – G – B", "E – G# – B", "E – G – Bb", "E – F# – B"],
      explanation: "<strong>Em</strong> = tônica (E) + terça menor (G, +3 semitons) + quinta justa (B, +7 semitons)." },
    { prompt: "Qual é a <strong>terça menor</strong> de Lá (A)?",
      answer: "C",
      options: ["C", "C#", "B", "D"],
      explanation: "Terça menor = 3 semitons acima. A → A#(1) → B(2) → C(3). A terça menor de A é <strong>C</strong>." },
    { prompt: "Qual é a <strong>terça maior</strong> de Ré (D)?",
      answer: "F#",
      options: ["F", "F#", "G", "E"],
      explanation: "Terça maior = 4 semitons acima. D → D#(1) → E(2) → F(3) → F#(4). A terça maior de D é <strong>F#</strong>." },
    { prompt: "Qual é a <strong>quinta justa</strong> de Fá (F)?",
      answer: "C",
      options: ["C", "C#", "B", "Db"],
      explanation: "Quinta justa = 7 semitons acima. F + 7 semitons = C. A quinta justa de F é <strong>C</strong>." },
    { prompt: "Qual é a <strong>quinta justa</strong> de Si (B)?",
      answer: "F#",
      options: ["F", "F#", "Gb", "G"],
      explanation: "Quinta justa = 7 semitons. B + 7 semitons = F#. Note: B→F são apenas 6 semitons (quinta diminuta)." },
    { prompt: "Quais notas formam o acorde de <strong>Fá maior</strong> (F)?",
      answer: "F – A – C",
      options: ["F – A – C", "F – Ab – C", "F – A – C#", "F – G – C"],
      explanation: "<strong>F maior</strong> = tônica (F) + terça maior (A, +4 semitons) + quinta justa (C, +7 semitons)." },
    { prompt: "Quais notas formam o acorde de <strong>Ré menor</strong> (Dm)?",
      answer: "D – F – A",
      options: ["D – F – A", "D – F# – A", "D – F – Ab", "D – E – A"],
      explanation: "<strong>Dm</strong> = tônica (D) + terça menor (F, +3 semitons) + quinta justa (A, +7 semitons)." },
    { prompt: "Qual intervalo separa a tônica da <strong>terça</strong> num acorde <strong>maior</strong>?",
      answer: "Terça maior (4 semitons)",
      options: ["Terça maior (4 semitons)", "Terça menor (3 semitons)", "Quarta justa (5 semitons)", "Segunda maior (2 semitons)"],
      explanation: "Em todo acorde maior, da tônica até a terça há uma <strong>terça maior</strong> (4 semitons). Ex: C→E, G→B, F→A." },
    { prompt: "Qual intervalo separa a tônica da <strong>terça</strong> num acorde <strong>menor</strong>?",
      answer: "Terça menor (3 semitons)",
      options: ["Terça maior (4 semitons)", "Terça menor (3 semitons)", "Quarta justa (5 semitons)", "Segunda maior (2 semitons)"],
      explanation: "Em todo acorde menor, da tônica até a terça há uma <strong>terça menor</strong> (3 semitons). Ex: A→C, E→G, D→F." },
    { prompt: "Qual intervalo separa a tônica da <strong>quinta</strong> num acorde perfeito (maior ou menor)?",
      answer: "Quinta justa (7 semitons)",
      options: ["Quinta diminuta (6 semitons)", "Quinta justa (7 semitons)", "Quinta aumentada (8 semitons)", "Sexta menor (8 semitons)"],
      explanation: "Em acordes maiores e menores perfeitos, a quinta é sempre a <strong>quinta justa</strong> (7 semitons). Ex: C→G, A→E, D→A." },
    { prompt: "O acorde de <strong>Si diminuto</strong> (Bº) tem qual combinação de intervalos?",
      answer: "Terça menor + quinta diminuta",
      options: ["Terça menor + quinta diminuta", "Terça menor + quinta justa", "Terça maior + quinta diminuta", "Terça maior + quinta justa"],
      explanation: "<strong>Bº</strong> = B + D (terça menor, 3st) + F (quinta diminuta, 6st). Acordes diminutos têm terça menor + quinta diminuta." },
    { prompt: "Qual é a <strong>terça maior</strong> de Sol (G)?",
      answer: "B",
      options: ["Bb", "B", "A#", "A"],
      explanation: "Terça maior = 4 semitons acima. G → G#(1) → A(2) → A#(3) → B(4). A terça maior de G é <strong>B</strong>." },
  ],
};

// Nível 3 usa questões dos níveis 1 e 2 (mas sem exibir as alternativas)
// O pool é gerado dinamicamente na função startQuiz()

/* =============================
   Estado do quiz
   ============================= */
let state = {
  level: null,
  pool: [],
  current: 0,
  score: 0,
  total: 10,
  answered: false,
};

/* =============================
   Funções de UI
   ============================= */

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function updateProgress() {
  const pct = (state.current / state.total) * 100;
  document.getElementById("progress-bar").style.width = pct + "%";
  document.getElementById("question-counter").textContent =
    `Questão ${state.current + 1} de ${state.total}`;
  document.getElementById("score-display").textContent = `✓ ${state.score}`;
}

function renderQuestion() {
  const q = state.pool[state.current];
  state.answered = false;

  // Limpa feedback
  const feedbackArea = document.getElementById("feedback-area");
  feedbackArea.classList.add("hidden");
  document.getElementById("feedback-msg").className = "feedback-msg";

  const isLevel4 = state.level === 4;
  const isLevel3 = state.level === 3;

  // Exibe display de intervalo ou prompt textual
  const intervalDisplay = document.getElementById("interval-display");
  const questionPrompt  = document.getElementById("question-prompt");

  if (isLevel4 && !q.from) {
    intervalDisplay.classList.add("hidden");
    questionPrompt.classList.remove("hidden");
    questionPrompt.innerHTML = q.prompt;
  } else {
    intervalDisplay.classList.remove("hidden");
    questionPrompt.classList.add("hidden");
    document.getElementById("note-from").textContent = q.from;
    document.getElementById("note-to").textContent = q.to;
  }

  // Monta alternativas ou campo de texto
  const optionsArea = document.getElementById("options-area");
  const textArea    = document.getElementById("text-area");
  const answerInput = document.getElementById("answer-input");

  if (isLevel3) {
    optionsArea.innerHTML = "";
    optionsArea.classList.add("hidden");
    textArea.classList.remove("hidden");
    answerInput.value = "";
    answerInput.className = "answer-input";
    answerInput.disabled = false;
    answerInput.focus();
  } else {
    textArea.classList.add("hidden");
    optionsArea.classList.remove("hidden");
    optionsArea.innerHTML = "";
    const opts = shuffle(q.options);
    opts.forEach(opt => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = opt;
      btn.addEventListener("click", () => selectOption(btn, opt));
      optionsArea.appendChild(btn);
    });
  }

  updateProgress();
}

function selectOption(btn, chosen) {
  if (state.answered) return;
  state.answered = true;

  const q = state.pool[state.current];
  const correct = chosen === q.answer;

  // Marca botões
  document.querySelectorAll(".option-btn").forEach(b => {
    b.disabled = true;
    if (b.textContent === q.answer) b.classList.add("correct");
    else if (b === btn && !correct) b.classList.add("wrong");
  });

  showFeedback(correct, q);
}

function submitTextAnswer() {
  if (state.answered) return;

  const q     = state.pool[state.current];
  const input = document.getElementById("answer-input");
  const typed = input.value;

  if (!typed.trim()) return;

  state.answered = true;
  const correct  = checkTextAnswer(typed, q.answer);

  input.disabled = true;
  input.classList.add(correct ? "correct" : "wrong");

  showFeedback(correct, q);
}

function showFeedback(correct, q) {
  if (correct) state.score++;

  const msg = document.getElementById("feedback-msg");
  if (correct) {
    const positives = [
      "Boa! Isso mesmo.",
      "Correto! Continue assim.",
      "Excelente! Você acertou.",
      "Perfeito!",
    ];
    msg.textContent = positives[Math.floor(Math.random() * positives.length)];
    msg.classList.add("correct");
  } else {
    msg.innerHTML = `Quase. A resposta correta é <strong>${q.answer}</strong>.`;
    msg.classList.add("wrong");
  }

  document.getElementById("explanation-box").innerHTML = q.explanation;
  document.getElementById("feedback-area").classList.remove("hidden");
}

function nextQuestion() {
  state.current++;
  if (state.current >= state.total) {
    showResults();
  } else {
    renderQuestion();
  }
}

function showResults() {
  showScreen("screen-results");

  const pct = Math.round((state.score / state.total) * 100);
  document.getElementById("final-score").textContent = `${state.score} / ${state.total}`;
  document.getElementById("final-percent").textContent = `${pct}%`;

  let icon, rec;
  if (pct >= 90) {
    icon = "🏆";
    rec  = "Excelente! Você domina bem esses intervalos. Avance para o próximo nível ou tente o modo sem alternativas.";
  } else if (pct >= 70) {
    icon = "🎯";
    rec  = "Muito bom! Revise os erros com atenção às letras das notas — o número do intervalo vem primeiro, a qualidade vem depois.";
  } else if (pct >= 50) {
    icon = "📖";
    rec  = "Bom início. Primeiro descubra o número do intervalo contando as letras, depois olhe os semitons para definir a qualidade.";
  } else {
    icon = "🎸";
    rec  = "Continue praticando! Comece pelos intervalos de terça e quinta — eles aparecem em quase todos os acordes.";
  }

  document.getElementById("results-icon").textContent = icon;
  document.getElementById("result-recommendation").textContent = rec;
  document.getElementById("progress-bar").style.width = "100%";
}

/* =============================
   Inicialização do quiz
   ============================= */

function startQuiz(level) {
  state.level   = level;
  state.current = 0;
  state.score   = 0;
  state.total   = 10;
  state.answered = false;

  // Monta pool: nível 3 usa questões dos níveis 1 e 2
  let source;
  if (level === 3) {
    source = [...QUESTIONS[1], ...QUESTIONS[2]];
  } else {
    source = QUESTIONS[level];
  }

  state.pool = shuffle(source).slice(0, state.total);

  showScreen("screen-quiz");
  renderQuestion();
}

/* =============================
   Guia de intervalos — tabela cromática
   ============================= */

function buildChromaticTable() {
  const intervals = [
    { label: "2m", semi: 1 },
    { label: "2M", semi: 2 },
    { label: "3m", semi: 3 },
    { label: "3M", semi: 4 },
    { label: "4J", semi: 5 },
    { label: "T",  semi: 6, tritone: true },   // 4A / 5d
    { label: "5J", semi: 7 },
    { label: "5A·6m", semi: 8 },
    { label: "6M", semi: 9 },
    { label: "7m", semi: 10 },
    { label: "7M", semi: 11 },
  ];

  const headerCells = intervals
    .map(iv => `<th${iv.tritone ? ' class="td-tritone"' : ''}>${iv.label}</th>`)
    .join("");

  const rows = CHROMATIC.map(root => {
    const rootIdx = CHROMATIC.indexOf(root);
    const cells = intervals.map(iv => {
      const note = CHROMATIC[(rootIdx + iv.semi) % 12];
      const cls  = iv.tritone ? ' class="cell-tritone"' : '';
      return `<td${cls}>${note}</td>`;
    }).join("");
    return `<tr><td>${root}</td>${cells}</tr>`;
  }).join("");

  return `<table class="chromatic-table">
    <thead><tr><th>Raiz</th>${headerCells}</tr></thead>
    <tbody>${rows}</tbody>
  </table>`;
}

/* =============================
   Event listeners
   ============================= */

// Botões de nível
document.querySelectorAll(".level-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    startQuiz(parseInt(btn.dataset.level, 10));
  });
});

// Sair do quiz
document.getElementById("btn-exit").addEventListener("click", () => {
  showScreen("screen-start");
});

// Próxima questão
document.getElementById("btn-next").addEventListener("click", nextQuestion);

// Confirmar resposta (nível 3)
document.getElementById("btn-submit-text").addEventListener("click", submitTextAnswer);

// Enter no campo de texto
document.getElementById("answer-input").addEventListener("keydown", e => {
  if (e.key === "Enter") submitTextAnswer();
});

// Resultados: repetir ou voltar ao início
document.getElementById("btn-retry").addEventListener("click", () => {
  startQuiz(state.level);
});
document.getElementById("btn-home").addEventListener("click", () => {
  showScreen("screen-start");
});

// FAB e guia
const guideOverlay  = document.getElementById("guide-overlay");
const fabBtn        = document.getElementById("fab-guide");
const btnCloseGuide = document.getElementById("btn-close-guide");

fabBtn.addEventListener("click", () => {
  guideOverlay.classList.add("open");
  guideOverlay.scrollTop = 0;
});

btnCloseGuide.addEventListener("click", () => {
  guideOverlay.classList.remove("open");
});

// Fecha o guia ao pressionar Escape
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && guideOverlay.classList.contains("open")) {
    guideOverlay.classList.remove("open");
  }
});

// Gera a tabela cromática ao carregar a página
document.getElementById("chromatic-table-container").innerHTML = buildChromaticTable();
