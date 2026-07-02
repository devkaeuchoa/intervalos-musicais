import { useMemo, useState } from 'react';
import { CHROMATIC } from '../data/musicTheory.js';
import { GUITAR_STRINGS, FRET_COUNT, FRET_MARKERS, noteAtFret } from '../data/guitarTheory.js';

function cellKey(s, f) {
  return `${s}-${f}`;
}

export default function Fretboard() {
  const [revealed, setRevealed] = useState(() => new Set());
  const [highlightedNote, setHighlightedNote] = useState(null);
  const [activeFilterNote, setActiveFilterNote] = useState(null);
  const [allRevealed, setAllRevealed] = useState(false);

  // Todas as células do braço, pré-computadas
  const allCells = useMemo(() => {
    const cells = [];
    GUITAR_STRINGS.forEach((openNote, sIdx) => {
      for (let f = 0; f <= FRET_COUNT; f++) {
        cells.push({ key: cellKey(sIdx, f), string: sIdx, fret: f, note: noteAtFret(openNote, f) });
      }
    });
    return cells;
  }, []);

  function resetToggleState() {
    setActiveFilterNote(null);
    setAllRevealed(false);
  }

  function handleCellClick(cell) {
    resetToggleState();

    if (!revealed.has(cell.key)) {
      setRevealed(prev => new Set(prev).add(cell.key));
      return;
    }

    // Já revelada: alterna destaque de todas as ocorrências dessa nota
    if (highlightedNote === cell.note) {
      setHighlightedNote(null);
      return;
    }

    setHighlightedNote(cell.note);
    setRevealed(prev => {
      const next = new Set(prev);
      allCells.forEach(c => { if (c.note === cell.note) next.add(c.key); });
      return next;
    });
  }

  function toggleAll() {
    setActiveFilterNote(null);
    setHighlightedNote(null);
    const show = !allRevealed;
    setAllRevealed(show);
    setRevealed(show ? new Set(allCells.map(c => c.key)) : new Set());
  }

  function applyNoteFilter(note) {
    setAllRevealed(false);

    if (activeFilterNote === note) {
      setActiveFilterNote(null);
      setHighlightedNote(null);
      setRevealed(new Set());
      return;
    }

    setActiveFilterNote(note);
    setHighlightedNote(note);
    setRevealed(new Set(allCells.filter(c => c.note === note).map(c => c.key)));
  }

  return (
    <>
      <p className="filter-label">Filtrar por nota fundamental:</p>
      <div className="note-filter-row">
        {CHROMATIC.map(note => (
          <button
            key={note}
            type="button"
            className={`note-filter-btn${activeFilterNote === note ? ' active' : ''}`}
            onClick={() => applyNoteFilter(note)}
          >
            {note}
          </button>
        ))}
      </div>

      <div className="fretboard-wrap">
        <div className="fretboard">
          <div className="fret-markers-row">
            {Array.from({ length: FRET_COUNT + 1 }, (_, f) => {
              const dots = FRET_MARKERS[f];
              return (
                <div key={f} className="fret-marker-cell">
                  {dots === 2 && <><span className="dot" /><span className="dot" /></>}
                  {dots === 1 && <span className="dot" />}
                </div>
              );
            })}
          </div>

          {GUITAR_STRINGS.map((openNote, sIdx) => {
            const thickness = 3 - sIdx * 0.4; // cordas graves mais grossas
            return (
              <div className="string-row" key={sIdx}>
                <span className="string-line" style={{ height: `${thickness}px` }} />
                {Array.from({ length: FRET_COUNT + 1 }, (_, f) => {
                  const cell = { key: cellKey(sIdx, f), string: sIdx, fret: f, note: noteAtFret(openNote, f) };
                  const isRevealed = revealed.has(cell.key);
                  const isHighlighted = isRevealed && highlightedNote === cell.note;
                  let cls = "fret-cell";
                  if (f === 0) cls += " fret-open";
                  if (isRevealed) cls += " revealed";
                  if (isHighlighted) cls += " highlighted";
                  return (
                    <button
                      type="button"
                      key={cell.key}
                      className={cls}
                      aria-label={`Corda ${6 - sIdx}, casa ${f}`}
                      onClick={() => handleCellClick(cell)}
                    >
                      <span className="note-badge-small">{isRevealed ? cell.note : ""}</span>
                    </button>
                  );
                })}
              </div>
            );
          })}

          <div className="fret-numbers-row">
            {Array.from({ length: FRET_COUNT + 1 }, (_, f) => (
              <div key={f} className="fret-num-cell">{f}</div>
            ))}
          </div>
        </div>
      </div>

      <div className="fretboard-actions">
        <button className="btn-secondary" onClick={toggleAll}>
          {allRevealed ? "Ocultar todas" : "Mostrar todas"}
        </button>
      </div>
    </>
  );
}
