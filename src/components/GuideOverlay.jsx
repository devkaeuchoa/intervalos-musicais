import ChromaticTable from './ChromaticTable.jsx';

export default function GuideOverlay({ open, onClose }) {
  return (
    <div className={`guide-overlay${open ? ' open' : ''}`}>
      <div className="guide-inner">

        <div className="guide-header">
          <span className="guide-title">♩ Guia de Intervalos</span>
          <button className="guide-close" aria-label="Fechar" onClick={onClose}>×</button>
        </div>

        {/* 1. Definição */}
        <section className="guide-section">
          <h3>O que é um intervalo musical?</h3>
          <p>Um <strong>intervalo</strong> é a distância entre duas notas. Essa distância tem um nome preciso que depende de duas informações: <strong>quantas letras</strong> existem entre as notas e <strong>quantos semitons</strong> as separam.</p>
          <p>Intervalos são a base de tudo em harmonia: escalas, acordes, progressões e melodias são construídos empilhando intervalos.</p>
          <div className="guide-callout">
            <strong>Regra fundamental:</strong> o nome do intervalo não vem só dos semitons — a grafia das notas também importa. B→F e F→B têm a mesma distância sonora (6 semitons), mas são intervalos diferentes: quinta diminuta e quarta aumentada.
          </div>
        </section>

        {/* 2. Como nomear */}
        <section className="guide-section">
          <h3>Como nomear um intervalo</h3>
          <div className="guide-steps">
            <div className="guide-step">
              <span className="step-num">1</span>
              <div className="step-text">
                <strong>Conte as letras</strong> da nota inicial até a final (incluindo as duas). Isso dá o <strong>número</strong> do intervalo.<br />
                Ex: C → E = C, D, E = <strong>3 letras → terça</strong>
              </div>
            </div>
            <div className="guide-step">
              <span className="step-num">2</span>
              <div className="step-text">
                <strong>Conte os semitons</strong> (cada tecla do piano, preta ou branca). Isso determina a <strong>qualidade</strong>: maior, menor, justa, aumentada ou diminuta.<br />
                Ex: C → E = 4 semitons → <strong>terça maior</strong>
              </div>
            </div>
          </div>
          <div className="guide-callout">
            <strong>Outro exemplo:</strong> C → Eb → 3 letras (C-D-E) = terça · 3 semitons = <strong>terça menor</strong>
          </div>
        </section>

        {/* 3. Tabela de referência */}
        <section className="guide-section">
          <h3>Tabela de referência</h3>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Símbolo</th>
                  <th>Semitons</th>
                  <th>Exemplo</th>
                  <th>Caráter</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Segunda menor</td>  <td className="td-sym">2m</td>  <td>1</td>  <td>C → C#</td> <td className="td-char">Tenso, dissonante</td></tr>
                <tr><td>Segunda maior</td>  <td className="td-sym">2M</td>  <td>2</td>  <td>C → D</td>  <td className="td-char">Passos de escala</td></tr>
                <tr><td>Terça menor</td>    <td className="td-sym">3m</td>  <td>3</td>  <td>A → C</td>  <td className="td-char">Melancólico, suave</td></tr>
                <tr><td>Terça maior</td>    <td className="td-sym">3M</td>  <td>4</td>  <td>C → E</td>  <td className="td-char">Alegre, brilhante</td></tr>
                <tr><td>Quarta justa</td>   <td className="td-sym">4J</td>  <td>5</td>  <td>C → F</td>  <td className="td-char">Estável, aberto</td></tr>
                <tr><td>Trítono (4A / 5d)</td><td className="td-sym td-tritone">T</td><td>6</td><td>F → B</td><td className="td-char">Instável, tenso</td></tr>
                <tr><td>Quinta justa</td>   <td className="td-sym">5J</td>  <td>7</td>  <td>C → G</td>  <td className="td-char">Forte, estável</td></tr>
                <tr><td>Quinta aumentada</td><td className="td-sym">5A</td> <td>8</td>  <td>C → G#</td> <td className="td-char">Suspenso, ambíguo</td></tr>
                <tr><td>Sexta menor</td>    <td className="td-sym">6m</td>  <td>8</td>  <td>A → F</td>  <td className="td-char">Amplo, melancólico</td></tr>
                <tr><td>Sexta maior</td>    <td className="td-sym">6M</td>  <td>9</td>  <td>C → A</td>  <td className="td-char">Amplo, alegre</td></tr>
                <tr><td>Sétima menor</td>   <td className="td-sym">7m</td>  <td>10</td> <td>C → Bb</td> <td className="td-char">Dominante, tenso</td></tr>
                <tr><td>Sétima maior</td>   <td className="td-sym">7M</td>  <td>11</td> <td>C → B</td>  <td className="td-char">Brilhante, instável</td></tr>
                <tr><td>Oitava justa</td>   <td className="td-sym">8J</td>  <td>12</td> <td>C → C</td>  <td className="td-char">Completo, uníssono</td></tr>
              </tbody>
            </table>
          </div>
          <p className="table-note">⚠ 5A e 6m têm o mesmo som (8 semitons). O nome correto depende da grafia: G# ou Ab.</p>
        </section>

        {/* 4. Escala cromática */}
        <section className="guide-section">
          <h3>Aplicação na escala cromática</h3>
          <p>A tabela abaixo mostra, a partir de cada nota raiz, qual nota corresponde a cada intervalo. Role horizontalmente para ver todos os intervalos.</p>
          <div className="table-wrap">
            <ChromaticTable />
          </div>
          <p className="table-note">Notas com # = sustenido (um semitom acima). Equivalências: C#=Db · D#=Eb · F#=Gb · G#=Ab · A#=Bb</p>
        </section>

        {/* 5. Intervalos em acordes */}
        <section className="guide-section">
          <h3>Intervalos formando acordes</h3>
          <p>Todo acorde é uma pilha de intervalos medidos a partir da <strong>tônica</strong>. Os acordes mais comuns usam apenas dois intervalos:</p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Acorde</th><th>Tônica→3ª</th><th>Tônica→5ª</th><th>Exemplo</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Maior</strong></td>  <td>3M (4 st)</td><td>5J (7 st)</td><td>C + E + G</td></tr>
                <tr><td><strong>Menor</strong></td>  <td>3m (3 st)</td><td>5J (7 st)</td><td>A + C + E</td></tr>
                <tr><td><strong>Diminuto</strong></td><td>3m (3 st)</td><td>5d (6 st)</td><td>B + D + F</td></tr>
                <tr><td><strong>Aumentado</strong></td><td>3M (4 st)</td><td>5A (8 st)</td><td>C + E + G#</td></tr>
              </tbody>
            </table>
          </div>
          <p>Para acordes de <strong>4 sons</strong> (tétrades), adiciona-se um terceiro intervalo: a sétima. Ex: Cmaj7 = C + E + G + B (3M + 5J + 7M).</p>
        </section>

      </div>
    </div>
  );
}
