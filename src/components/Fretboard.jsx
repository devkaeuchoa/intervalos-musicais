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
  const [toolsOpen, setToolsOpen] = useState(false);
  const [triadQuality, setTriadQuality] = useState(null);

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
      setTriadQuality(null);
      return;
    }

    setHighlightedNote(cell.note);
    setTriadQuality(null);
    setRevealed(prev => {
      const next = new Set(prev);
      allCells.forEach(c => { if (c.note === cell.note) next.add(c.key); });
      return next;
    });
  }

  function toggleAll() {
    setActiveFilterNote(null);
    setHighlightedNote(null);
    setTriadQuality(null);
    const show = !allRevealed;
    setAllRevealed(show);
    setRevealed(show ? new Set(allCells.map(c => c.key)) : new Set());
  }

  function applyNoteFilter(note) {
    setAllRevealed(false);

    if (activeFilterNote === note) {
      setActiveFilterNote(null);
      setHighlightedNote(null);
      setTriadQuality(null);
      return;
    }

    setActiveFilterNote(note);
    setHighlightedNote(note);
    setTriadQuality(null);
    setRevealed(prev => {
      const next = new Set(prev);
      allCells.forEach(c => { if (c.note === note) next.add(c.key); });
      return next;
    });
  }

  function handleShowTriad() {
    if (!highlightedNote) return;
    setTriadQuality(q => (q === 'major' ? 'minor' : 'major'));
  }

  function clearAll() {
    setRevealed(new Set());
    setHighlightedNote(null);
    setActiveFilterNote(null);
    setAllRevealed(false);
    setTriadQuality(null);
  }

  const triadInfo = useMemo(() => {
    if (!triadQuality || !highlightedNote) return null;
    const rootIdx = CHROMATIC.indexOf(highlightedNote);
    const thirdSemi = triadQuality === 'major' ? 4 : 3;
    return {
      root: highlightedNote,
      third: CHROMATIC[(rootIdx + thirdSemi) % 12],
      fifth: CHROMATIC[(rootIdx + 7) % 12],
    };
  }, [triadQuality, highlightedNote]);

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
          <div className="fretboard-scroll">
            <div className="fretboard-grid">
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
                      const isRevealedIndividually = revealed.has(cell.key);

                      let inTriadRole = null;
                      if (triadInfo) {
                        if (cell.note === triadInfo.root) inTriadRole = "root";
                        else if (cell.note === triadInfo.third) inTriadRole = "third";
                        else if (cell.note === triadInfo.fifth) inTriadRole = "fifth";
                      }

                      const isRevealed = isRevealedIndividually || inTriadRole !== null;
                      const isHighlighted = triadInfo
                        ? inTriadRole === "root"
                        : (isRevealedIndividually && highlightedNote === cell.note);
                      const isDimmed = triadInfo
                        ? inTriadRole === null
                        : (highlightedNote !== null && highlightedNote !== cell.note);

                      let cls = "fret-cell";
                      if (f === 0) cls += " fret-open";
                      if (isRevealed) cls += " revealed";
                      if (isHighlighted) cls += " highlighted";
                      if (inTriadRole === "third") cls += " role-third";
                      if (inTriadRole === "fifth") cls += " role-fifth";
                      if (isDimmed) cls += " dimmed";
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

          <div className="fretboard-toolbar">
            <button
              type="button"
              className="toolbar-toggle"
              aria-expanded={toolsOpen}
              onClick={() => setToolsOpen(o => !o)}
            >
              {toolsOpen ? "Ferramentas ▲" : "Ferramentas ▼"}
            </button>

            {toolsOpen && (
              <div className="toolbar-buttons">
                <button className="btn-secondary" onClick={toggleAll}>
                  {allRevealed ? "Ocultar todas" : "Mostrar todas"}
                </button>
                <button
                  className="btn-secondary"
                  disabled={!highlightedNote}
                  title={!highlightedNote ? "Selecione uma nota no braço ou no filtro" : undefined}
                  onClick={handleShowTriad}
                >
                  Mostrar Tríade{triadQuality ? ` (${triadQuality === 'major' ? 'Maior' : 'Menor'})` : ''}
                </button>
                <button className="btn-secondary" onClick={clearAll}>
                  Limpar
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="fretboard-legend">
        <span className="legend-item"><span className="legend-swatch swatch-normal" /> Nota revelada</span>
        <span className="legend-item"><span className="legend-swatch swatch-root" /> Tônica selecionada</span>
        <span className="legend-item"><span className="legend-swatch swatch-third" /> Terça da tríade</span>
        <span className="legend-item"><span className="legend-swatch swatch-fifth" /> Quinta da tríade</span>
        <span className="legend-item"><span className="legend-swatch swatch-dimmed" /> Fora de foco</span>
      </div>
    </>
  );
}
