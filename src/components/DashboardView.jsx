import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function DashboardView({
  artigos,
  userCount,
  onEditArticle,
  onDeleteArticle,
  onNavigateToArticles,
  onNewArticle
}) {
  const containerRef = useRef(null);

  // GSAP Entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.kpi-card', {
        opacity: 0,
        y: 24,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out'
      });

      gsap.from('.dashboard-section-block', {
        opacity: 0,
        y: 30,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.2
      });
    }, containerRef);

    return () => ctx.revert();
  }, [artigos]);

  // Derived metrics
  const totalArtigos = artigos.length;

  // Extract unique categories & counts
  const categoryCounts = artigos.reduce((acc, curr) => {
    const cat = curr.categoria ? curr.categoria.trim() : 'Sem Categoria';
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});

  const categoryEntries = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1]);
  const totalCategories = categoryEntries.length;

  // Latest article
  const latestArticle = artigos.length > 0 ? artigos[0] : null;

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Recentemente';
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return 'Recente';
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const getRelativeTime = (dateStr) => {
    if (!dateStr) return 'Atualizado';
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return 'Hoje';
    const diffMs = Date.now() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffHours < 1) return 'há poucos minutos';
    if (diffHours < 24) return `há ${diffHours}h atrás`;
    if (diffDays === 1) return 'ontem';
    return `há ${diffDays} dias`;
  };

  const recentArticles = artigos.slice(0, 5);

  return (
    <div ref={containerRef} className="dashboard-content-wrapper">
      {/* Welcome Banner */}
      <div className="dashboard-welcome-banner">
        <div className="banner-text">
          <span className="banner-kicker">Visão Geral da Plataforma</span>
          <h1 className="banner-title">Minha Saúde Feminina</h1>
          <p className="banner-description">
            Monitore o alcance do conteúdo, artigos publicados e o crescimento da comunidade feminina com métricas em tempo real.
          </p>
        </div>
        <div className="banner-actions">
          <button onClick={onNewArticle} className="btn-primary-glow">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 5v14M5 12h14" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>Publicar Novo Artigo</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Row (4 Cards) */}
      <div className="kpi-grid">
        {/* Card 1: Total de Artigos */}
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Total de Artigos</span>
            <div className="kpi-icon-wrap rose">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="14 2 14 8 20 8" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="16" y1="13" x2="8" y2="13" strokeLinecap="round"/>
                <line x1="16" y1="17" x2="8" y2="17" strokeLinecap="round"/>
              </svg>
            </div>
          </div>
          <div className="kpi-number">{totalArtigos}</div>
          <div className="kpi-footer">
            <span className="kpi-badge positive">Publicados</span>
            <span className="kpi-subtext">Sincronizado via Supabase</span>
          </div>
        </div>

        {/* Card 2: Categorias Ativas */}
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Categorias Ativas</span>
            <div className="kpi-icon-wrap purple">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 9h16M4 15h16M10 3L8 21M16 3l-2 18" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
          <div className="kpi-number">{totalCategories}</div>
          <div className="kpi-footer">
            <span className="kpi-badge neutral">Segmentos</span>
            <span className="kpi-subtext">Saúde, Bem-estar & mais</span>
          </div>
        </div>

        {/* Card 3: Usuárias Cadastradas */}
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Usuárias na Plataforma</span>
            <div className="kpi-icon-wrap wine">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="9" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
          <div className="kpi-number">{userCount !== null ? userCount : '—'}</div>
          <div className="kpi-footer">
            <span className="kpi-badge neutral">Tabela Supabase</span>
            <span className="kpi-subtext">Registros ativos</span>
          </div>
        </div>

        {/* Card 4: Última Publicação */}
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Última Publicação</span>
            <div className="kpi-icon-wrap amber">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="12 6 12 12 16 14" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
          <div className="kpi-latest-title" title={latestArticle ? latestArticle.titulo : 'Nenhum artigo'}>
            {latestArticle ? latestArticle.titulo : 'Sem publicações'}
          </div>
          <div className="kpi-footer">
            <span className="kpi-badge rose">
              {latestArticle ? getRelativeTime(latestArticle.data_publicacao) : 'N/A'}
            </span>
            <span className="kpi-subtext">
              {latestArticle ? formatDate(latestArticle.data_publicacao) : '—'}
            </span>
          </div>
        </div>
      </div>

      {/* 2-Column Split: Category Distribution + Recent Articles */}
      <div className="dashboard-sections-grid">
        {/* Left: Category Distribution */}
        <div className="dashboard-section-block category-distribution-card">
          <div className="section-block-header">
            <div>
              <h3 className="section-title">Distribuição por Categoria</h3>
              <p className="section-subtitle">Proporção de artigos por tema</p>
            </div>
            <span className="category-count-pill">{totalCategories} temas</span>
          </div>

          <div className="category-bars-list">
            {categoryEntries.length === 0 ? (
              <div className="empty-category-msg">Nenhuma categoria registrada ainda.</div>
            ) : (
              categoryEntries.map(([categoryName, count], idx) => {
                const percentage = totalArtigos > 0 ? Math.round((count / totalArtigos) * 100) : 0;
                return (
                  <div key={categoryName} className="category-bar-row">
                    <div className="category-row-meta">
                      <span className="category-name-badge">
                        <span className="category-color-dot" style={{ opacity: 1 - idx * 0.15 }} />
                        {categoryName}
                      </span>
                      <span className="category-numbers">
                        <strong>{count}</strong> {count === 1 ? 'artigo' : 'artigos'} ({percentage}%)
                      </span>
                    </div>
                    <div className="category-track">
                      <div
                        className="category-fill"
                        style={{
                          width: `${percentage}%`,
                          transition: 'width 1s cubic-bezier(0.16, 1, 0.3, 1)'
                        }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right: Recent Articles Showcase */}
        <div className="dashboard-section-block recent-articles-card">
          <div className="section-block-header">
            <div>
              <h3 className="section-title">Artigos Recentes</h3>
              <p className="section-subtitle">Últimas publicações no portal</p>
            </div>
            <button onClick={onNavigateToArticles} className="btn-link-action">
              <span>Gerenciar todos</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          <div className="recent-articles-list">
            {recentArticles.length === 0 ? (
              <div className="empty-articles-msg">
                Nenhum artigo publicado ainda. Publique o primeiro artigo para visualizá-lo aqui!
              </div>
            ) : (
              recentArticles.map((artigo) => (
                <div key={artigo.id} className="recent-article-item">
                  <div className="recent-article-info">
                    <div className="recent-article-top">
                      <span className="badge-pill category">{artigo.categoria}</span>
                      <span className="recent-article-date">
                        {formatDate(artigo.data_publicacao)}
                      </span>
                    </div>
                    <h4 className="recent-article-title">{artigo.titulo}</h4>
                    <p className="recent-article-summary">{artigo.resumo}</p>
                  </div>

                  <div className="recent-article-actions">
                    <button
                      onClick={() => onEditArticle(artigo)}
                      className="btn-action-icon edit"
                      title="Editar artigo"
                      aria-label={`Editar ${artigo.titulo}`}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                    <button
                      onClick={() => onDeleteArticle(artigo)}
                      className="btn-action-icon delete"
                      title="Excluir artigo"
                      aria-label={`Excluir ${artigo.titulo}`}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" strokeLinecap="round" strokeLinejoin="round"/>
                        <line x1="10" y1="11" x2="10" y2="17" strokeLinecap="round"/>
                        <line x1="14" y1="11" x2="14" y2="17" strokeLinecap="round"/>
                      </svg>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
