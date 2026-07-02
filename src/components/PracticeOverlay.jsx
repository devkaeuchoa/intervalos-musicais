import Fretboard from './Fretboard.jsx';

export default function PracticeOverlay({ open, onClose }) {
  return (
    <div className={`guide-overlay${open ? ' open' : ''}`}>
      <div className="guide-inner">

        <div className="guide-header">
          <span className="guide-title">🎸 Prática Violão</span>
          <button className="guide-close" aria-label="Fechar" onClick={onClose}>×</button>
        </div>

        <section className="guide-section">
          <h3>Braço do violão</h3>
          <p>Toque numa casa para revelar a nota. Toque de novo numa nota já revelada para destacar todas as ocorrências dela no braço — uma forma de treinar onde cada nota se repete.</p>

          <Fretboard />
        </section>

      </div>
    </div>
  );
}
