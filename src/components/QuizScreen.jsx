import { useMemo, useState } from 'react';
import { QUESTIONS, shuffle, checkTextAnswer } from '../data/musicTheory.js';

const TOTAL = 10;
const POSITIVE_MESSAGES = [
  "Boa! Isso mesmo.",
  "Correto! Continue assim.",
  "Excelente! Você acertou.",
  "Perfeito!",
];

function buildPool(level) {
  const source = level === 3 ? [...QUESTIONS[1], ...QUESTIONS[2]] : QUESTIONS[level];
  return shuffle(source).slice(0, TOTAL);
}

export default function QuizScreen({ level, onExit, onFinish }) {
  const [pool] = useState(() => buildPool(level));
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selected, setSelected] = useState(null);
  const [textValue, setTextValue] = useState("");
  const [textCorrect, setTextCorrect] = useState(null);

  const q = pool[current];
  const isLevel4 = level === 4;
  const isLevel3 = level === 3;

  const options = useMemo(() => shuffle(q.options), [current]); // eslint-disable-line react-hooks/exhaustive-deps

  const feedbackMsg = useMemo(
    () => POSITIVE_MESSAGES[Math.floor(Math.random() * POSITIVE_MESSAGES.length)],
    [current]
  );

  function selectOption(opt) {
    if (answered) return;
    setAnswered(true);
    setSelected(opt);
    if (opt === q.answer) setScore(s => s + 1);
  }

  function submitText() {
    if (answered || !textValue.trim()) return;
    const correct = checkTextAnswer(textValue, q.answer);
    setAnswered(true);
    setTextCorrect(correct);
    if (correct) setScore(s => s + 1);
  }

  function next() {
    if (current + 1 >= TOTAL) {
      onFinish(score, TOTAL);
      return;
    }
    setCurrent(c => c + 1);
    setAnswered(false);
    setSelected(null);
    setTextValue("");
    setTextCorrect(null);
  }

  const correct = isLevel3 ? textCorrect : (selected !== null && selected === q.answer);
  const progressPct = (current / TOTAL) * 100;

  return (
    <div className="screen active">
      <div className="card">
        <div className="quiz-header">
          <div className="header-top">
            <button className="btn-exit" title="Voltar ao início" onClick={onExit}>← Sair</button>
            <span className="q-counter">Questão {current + 1} de {TOTAL}</span>
            <span className="score-display">✓ {score}</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <div id="question-area">
          {isLevel4 && !q.from ? (
            <p className="question-prompt" dangerouslySetInnerHTML={{ __html: q.prompt }} />
          ) : (
            <div className="interval-display">
              <span className="note-badge">{q.from}</span>
              <span className="arrow">→</span>
              <span className="note-badge">{q.to}</span>
            </div>
          )}
        </div>

        {isLevel3 ? (
          <div className="text-area">
            <input
              type="text"
              className={`answer-input${answered ? (textCorrect ? ' correct' : ' wrong') : ''}`}
              placeholder="Ex: terça maior, 5J, segunda menor…"
              autoComplete="off"
              spellCheck="false"
              value={textValue}
              disabled={answered}
              onChange={e => setTextValue(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") submitText(); }}
              autoFocus
            />
            <button className="btn-primary" onClick={submitText}>Confirmar</button>
          </div>
        ) : (
          <div className="options-grid">
            {options.map(opt => {
              let cls = "option-btn";
              if (answered) {
                if (opt === q.answer) cls += " correct";
                else if (opt === selected) cls += " wrong";
              }
              return (
                <button
                  key={opt}
                  className={cls}
                  disabled={answered}
                  onClick={() => selectOption(opt)}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        {answered && (
          <div className="feedback-area">
            <p className={`feedback-msg ${correct ? 'correct' : 'wrong'}`}>
              {correct
                ? feedbackMsg
                : <>Quase. A resposta correta é <strong>{q.answer}</strong>.</>}
            </p>
            <div className="explanation-box" dangerouslySetInnerHTML={{ __html: q.explanation }} />
            <button className="btn-primary" onClick={next}>Próxima questão →</button>
          </div>
        )}
      </div>
    </div>
  );
}
