export default function Header({ onOpenGuide, onOpenPractice, onOpenMobileMenu, isMobileMenuOpen }) {
  return (
    <header className="app-header">
      <span className="app-header-brand">♩ Treino Musical</span>

      <nav className="app-nav">
        <button className="app-nav-item" onClick={onOpenGuide}>Intervalos</button>
        <button className="app-nav-item" onClick={onOpenPractice}>Prática Violão</button>
      </nav>

      <button
        className="hamburger"
        aria-label="Abrir menu"
        aria-expanded={isMobileMenuOpen}
        onClick={onOpenMobileMenu}
      >
        <span></span><span></span><span></span>
      </button>
    </header>
  );
}
