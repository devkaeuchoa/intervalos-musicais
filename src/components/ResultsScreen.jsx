function getRecommendation(pct) {
  if (pct >= 90) {
    return { icon: "🏆", rec: "Excelente! Você domina bem esses intervalos. Avance para o próximo nível ou tente o modo sem alternativas." };
  }
  if (pct >= 70) {
    return { icon: "🎯", rec: "Muito bom! Revise os erros com atenção às letras das notas — o número do intervalo vem primeiro, a qualidade vem depois." };
  }
  if (pct >= 50) {
    return { icon: "📖", rec: "Bom início. Primeiro descubra o número do intervalo contando as letras, depois olhe os semitons para definir a qualidade." };
  }
  return { icon: "🎸", rec: "Continue praticando! Comece pelos intervalos de terça e quinta — eles aparecem em quase todos os acordes." };
}

export default function ResultsScreen({ score, total, onRetry, onHome }) {
  const pct = Math.round((score / total) * 100);
  const { icon, rec } = getRecommendation(pct);

  return (
    <div className="screen active">
      <div className="card">
        <div className="results-icon">{icon}</div>
        <h2>Sessão concluída!</h2>
        <div className="results-score-block">
          <span className="final-score">{score} / {total}</span>
          <span className="final-percent">{pct}%</span>
        </div>
        <p className="recommendation">{rec}</p>
        <div className="results-actions">
          <button className="btn-secondary" onClick={onRetry}>Repetir nível</button>
          <button className="btn-primary" onClick={onHome}>Escolher nível</button>
        </div>
      </div>
    </div>
  );
}
