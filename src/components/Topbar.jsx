export default function Topbar({
  activeView,
  onNewArticle,
  onRefresh,
  isRefreshing,
  supabaseConnected
}) {
  return (
    <header className="admin-topbar">
      <div className="topbar-left">
        <div className="topbar-breadcrumb">
          <span className="crumb-root">Minha Saúde Feminina</span>
          <span className="crumb-separator">/</span>
          <span className="crumb-current">
            {activeView === 'dashboard' ? 'Dashboard' : 'Gestão de Artigos'}
          </span>
        </div>
        <h2 className="topbar-heading">
          {activeView === 'dashboard' ? 'Painel de Controle e Métricas' : 'Gestão de Artigos e Publicações'}
        </h2>
      </div>

      <div className="topbar-right">
        {/* Supabase Status Pill */}
        <div className="topbar-status-pill" title="Status da Conexão com o Supabase">
          <span className={`status-dot ${supabaseConnected ? 'online' : 'checking'}`} />
          <span className="status-label">
            {supabaseConnected ? 'Supabase Ativo' : 'Sincronizando...'}
          </span>
        </div>

        {/* Refresh Data Button */}
        <button
          onClick={onRefresh}
          className={`topbar-btn-icon ${isRefreshing ? 'spinning' : ''}`}
          title="Recarregar dados do Supabase"
          aria-label="Recarregar dados"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3 3v5h5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M21 21v-5h-5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* Quick New Article Button (shown if in dashboard) */}
        {activeView === 'dashboard' && (
          <button onClick={onNewArticle} className="topbar-btn-primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 5v14M5 12h14" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>Novo Artigo</span>
          </button>
        )}
      </div>
    </header>
  );
}
