export default function MobileMenu({ open, onClose, onOpenGuide, onOpenPractice }) {
  return (
    <>
      <div
        className={`mobile-menu-backdrop${open ? ' open' : ''}`}
        onClick={onClose}
      />
      <aside className={`mobile-menu${open ? ' open' : ''}`}>
        <div className="mobile-menu-header">
          <span className="app-header-brand">♩ Treino Musical</span>
          <button className="mobile-menu-close" aria-label="Fechar menu" onClick={onClose}>×</button>
        </div>
        <nav className="mobile-menu-nav">
          <button className="app-nav-item" onClick={onOpenGuide}>Intervalos</button>
          <button className="app-nav-item" onClick={onOpenPractice}>Prática Violão</button>
        </nav>
      </aside>
    </>
  );
}
