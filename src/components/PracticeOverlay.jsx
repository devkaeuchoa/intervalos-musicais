import { useEffect, useState } from 'react';
import Fretboard from './Fretboard.jsx';

export default function PracticeOverlay({ open, onClose }) {
  const [helpOpen, setHelpOpen] = useState(false);

  useEffect(() => {
    if (!open) setHelpOpen(false);
  }, [open]);

  return (
    <>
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

      {open && (
        <button
          type="button"
          className="practice-fab"
          title="Como usar o braço"
          aria-label="Como usar o braço"
          onClick={() => setHelpOpen(true)}
        >
          ?
        </button>
      )}

      {open && helpOpen && (
        <div className="help-modal-backdrop" onClick={() => setHelpOpen(false)}>
          <div className="help-modal" onClick={e => e.stopPropagation()}>
            <button className="guide-close" aria-label="Fechar" onClick={() => setHelpOpen(false)}>×</button>
            <h3>Como usar o braço</h3>
            <ul>
              <li><strong>Toque numa casa</strong> para revelar a nota daquele ponto.</li>
              <li><strong>Toque de novo</strong> numa nota já revelada para destacar todas as ocorrências dela no braço.</li>
              <li><strong>Filtro por nota fundamental</strong>: os botões C, C#, D... selecionam uma nota e a destacam em todo o braço.</li>
              <li><strong>Ferramentas</strong> (abaixo dos números de casa): mostra ou oculta todas as notas, exibe a tríade (maior/menor) da nota selecionada, ou limpa o braço.</li>
              <li><strong>Mostrar Tríade</strong> só fica disponível com uma nota selecionada — ela desenha a tônica, a terça e a quinta da tríade, cada uma com uma cor (veja a legenda abaixo do braço).</li>
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
