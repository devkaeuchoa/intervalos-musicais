const LEVELS = [
  { level: 1, title: "Notas naturais", desc: "Sem acidentes — intervalos básicos" },
  { level: 2, title: "Com acidentes", desc: "Sustenidos e bemóis incluídos" },
  { level: 3, title: "Sem alternativas", desc: "Digite o nome do intervalo" },
  { level: 4, title: "Formação de acordes", desc: "Intervalos aplicados a tríades" },
];

export default function StartScreen({ onSelectLevel }) {
  return (
    <div className="screen active">
      <div className="card">
        <div className="app-logo">♩</div>
        <h1>Treino de Intervalos Musicais</h1>
        <p className="subtitle">Escolha um nível para começar a praticar</p>
        <div className="levels-grid">
          {LEVELS.map(l => (
            <button
              key={l.level}
              className="level-btn"
              onClick={() => onSelectLevel(l.level)}
            >
              <span className="level-num">{l.level}</span>
              <div className="level-info">
                <span className="level-title">{l.title}</span>
                <span className="level-desc">{l.desc}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
