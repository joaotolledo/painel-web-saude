import { useState } from 'react';

export default function Sidebar({
  activeView,
  setActiveView,
  onNewArticle,
  onReplayPreloader,
  articleCount,
  supabaseConnected
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (view) => {
    setActiveView(view);
    setMobileOpen(false);
  };

  const handleNewClick = () => {
    if (onNewArticle) onNewArticle();
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        className="sidebar-mobile-toggle"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label={mobileOpen ? 'Fechar menu lateral' : 'Abrir menu lateral'}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {mobileOpen ? (
            <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" strokeLinejoin="round" />
          )}
        </svg>
      </button>

      {/* Backdrop for Mobile */}
      {mobileOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Main Sidebar */}
      <aside className={`admin-sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="sidebar-inner">
          {/* Brand Header */}
          <div className="sidebar-brand">
            <div className="brand-icon-box">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 5v14" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="brand-text">
              <span className="brand-name">Saúde Feminina</span>
              <span className="brand-tag">Painel Admin</span>
            </div>
          </div>

          {/* Quick Action Button */}
          <div className="sidebar-action-wrap">
            <button onClick={handleNewClick} className="btn-new-article">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 5v14M5 12h14" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Novo Artigo</span>
            </button>
          </div>

          {/* Navigation Section */}
          <nav className="sidebar-nav" aria-label="Navegação Principal">
            <span className="nav-group-title">Menu Principal</span>

            <button
              onClick={() => handleNavClick('dashboard')}
              className={`nav-item ${activeView === 'dashboard' ? 'active' : ''}`}
            >
              <div className="nav-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="7" height="9" rx="1.5" />
                  <rect x="14" y="3" width="7" height="5" rx="1.5" />
                  <rect x="14" y="12" width="7" height="9" rx="1.5" />
                  <rect x="3" y="16" width="7" height="5" rx="1.5" />
                </svg>
              </div>
              <span className="nav-label">Dashboard</span>
              {activeView === 'dashboard' && <span className="nav-pill-indicator" />}
            </button>

            <button
              onClick={() => handleNavClick('articles')}
              className={`nav-item ${activeView === 'articles' ? 'active' : ''}`}
            >
              <div className="nav-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="14 2 14 8 20 8" strokeLinecap="round" strokeLinejoin="round"/>
                  <line x1="16" y1="13" x2="8" y2="13" strokeLinecap="round"/>
                  <line x1="16" y1="17" x2="8" y2="17" strokeLinecap="round"/>
                  <polyline points="10 9 9 9 8 9" strokeLinecap="round"/>
                </svg>
              </div>
              <span className="nav-label">Gestão de Artigos</span>
              {articleCount !== undefined && (
                <span className="nav-count-badge">{articleCount}</span>
              )}
              {activeView === 'articles' && <span className="nav-pill-indicator" />}
            </button>
          </nav>

          {/* Database Connection & Utility Footer */}
          <div className="sidebar-footer">
            {/* Supabase Connection Status */}
            <div className="connection-status-card">
              <div className="status-indicator-dot online" />
              <div className="status-info">
                <span className="status-title">Supabase Database</span>
                <span className="status-desc">
                  {supabaseConnected ? 'Conectado em tempo real' : 'Verificando conexão...'}
                </span>
              </div>
            </div>

            {/* Replay Animation Utility */}
            <button
              onClick={onReplayPreloader}
              className="btn-replay-animation"
              title="Rever animação GSAP de abertura"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M3 3v5h5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Ver Abertura GSAP</span>
            </button>

            {/* Admin Profile Pill */}
            <div className="admin-profile-pill">
              <div className="admin-avatar">MS</div>
              <div className="admin-profile-meta">
                <span className="admin-name">Administradora</span>
                <span className="admin-role">Editora Chefe</span>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
