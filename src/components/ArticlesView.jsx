import { useState } from 'react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

export default function ArticlesView({
  artigos,
  titulo,
  setTitulo,
  resumo,
  setResumo,
  categoria,
  setCategoria,
  conteudo,
  setConteudo,
  editandoId,
  onCancelarEdicao,
  onSalvarArtigo,
  onEditarArtigo,
  onExcluirArtigo,
  isSaving
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');

  // Extract categories for filter pills
  const categories = ['Todas', ...new Set(artigos.map((a) => a.categoria).filter(Boolean))];

  // Filter articles based on search & category pill
  const filteredArticles = artigos.filter((artigo) => {
    const matchesSearch =
      artigo.titulo?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      artigo.resumo?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      artigo.categoria?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === 'Todas' || artigo.categoria === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Recente';
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return 'Recente';
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="articles-management-layout">
      {/* LEFT COLUMN: Article Form & Rich Text Editor */}
      <div className="article-form-column">
        <div className="article-form-card">
          <div className="form-card-header">
            <div className="form-header-badge">
              {editandoId ? (
                <span className="badge-mode editing">
                  <span className="dot pulse" /> Modo Edição
                </span>
              ) : (
                <span className="badge-mode creating">
                  <span className="dot" /> Novo Conteúdo
                </span>
              )}
            </div>
            <h3 className="form-card-title">
              {editandoId ? 'Editar Artigo Selecionado' : 'Criar e Publicar Artigo'}
            </h3>
            <p className="form-card-subtitle">
              Preencha os campos e utilize o editor de texto rico para diagramar o artigo da plataforma.
            </p>
          </div>

          <form onSubmit={onSalvarArtigo} className="article-form-element">
            {/* Input: Título */}
            <div className="form-group">
              <label htmlFor="artigo-titulo" className="form-label">
                Título do Artigo <span className="required">*</span>
              </label>
              <input
                id="artigo-titulo"
                type="text"
                placeholder="ex: As 4 Fases do Ciclo Menstrual"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                required
                className="form-input"
              />
            </div>

            {/* Input: Resumo */}
            <div className="form-group">
              <label htmlFor="artigo-resumo" className="form-label">
                Resumo Curto <span className="required">*</span>
              </label>
              <input
                id="artigo-resumo"
                type="text"
                placeholder="ex: Entenda como os hormônios afetam seu bem-estar diário"
                value={resumo}
                onChange={(e) => setResumo(e.target.value)}
                required
                className="form-input"
              />
            </div>

            {/* Input: Categoria */}
            <div className="form-group">
              <label htmlFor="artigo-categoria" className="form-label">
                Categoria <span className="required">*</span>
              </label>
              <input
                id="artigo-categoria"
                type="text"
                placeholder="ex: Saúde, Bem-estar, Ciclo Menstrual, Nutrição"
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
                required
                className="form-input"
              />
            </div>

            {/* Rich Text Editor */}
            <div className="form-group editor-group">
              <label className="form-label">
                Conteúdo do Artigo (Rich Text) <span className="required">*</span>
              </label>
              <div className="editor-container">
                <ReactQuill
                  theme="snow"
                  value={conteudo}
                  onChange={setConteudo}
                  placeholder="Escreva aqui o conteúdo completo do artigo, adicione títulos, formatações e listas..."
                />
              </div>
            </div>

            {/* Form Actions */}
            <div className="form-actions-row">
              <button
                type="submit"
                disabled={isSaving}
                className={`btn-submit-article ${editandoId ? 'editing' : 'publishing'}`}
              >
                {isSaving ? (
                  <>
                    <span className="spinner-sm" />
                    <span>Salvando alterações...</span>
                  </>
                ) : editandoId ? (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span>Atualizar Artigo</span>
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M12 5v14M5 12h14" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span>Publicar Artigo</span>
                  </>
                )}
              </button>

              {editandoId && (
                <button
                  type="button"
                  onClick={onCancelarEdicao}
                  className="btn-cancel-edit"
                  title="Cancelar edição e voltar ao modo de novo artigo"
                >
                  Cancelar Edição
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* RIGHT COLUMN: Published Articles List with Search & Filters */}
      <div className="article-list-column">
        <div className="article-list-card">
          <div className="list-card-header">
            <div>
              <h3 className="list-card-title">Artigos Publicados</h3>
              <p className="list-card-subtitle">
                {artigos.length} {artigos.length === 1 ? 'artigo cadastrado' : 'artigos cadastrados'} no Supabase
              </p>
            </div>
          </div>

          {/* Search & Filter Bar */}
          <div className="list-filter-bar">
            <div className="search-input-wrapper">
              <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <input
                type="text"
                placeholder="Buscar por título, resumo ou categoria..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="search-clear-btn"
                  title="Limpar pesquisa"
                >
                  &times;
                </button>
              )}
            </div>

            {/* Category Pills */}
            <div className="category-pills-row">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`category-pill ${selectedCategory === cat ? 'active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Articles Feed */}
          <div className="published-feed">
            {filteredArticles.length === 0 ? (
              <div className="empty-feed-state">
                <div className="empty-icon-box">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                </div>
                <h4>Nenhum artigo encontrado</h4>
                <p>Tente ajustar os termos de busca ou selecione outra categoria.</p>
              </div>
            ) : (
              filteredArticles.map((artigo) => {
                const isCurrentEditing = editandoId === artigo.id;
                return (
                  <div
                    key={artigo.id}
                    className={`published-article-card ${isCurrentEditing ? 'active-editing-card' : ''}`}
                  >
                    <div className="card-top-meta">
                      <span className="badge-pill category">{artigo.categoria}</span>
                      <span className="card-meta-date">{formatDate(artigo.data_publicacao)}</span>
                    </div>

                    <h4 className="card-article-title">{artigo.titulo}</h4>
                    <p className="card-article-summary">{artigo.resumo}</p>

                    <div className="card-actions-bar">
                      <div className="card-id-tag">ID #{artigo.id}</div>
                      <div className="card-buttons-group">
                        <button
                          onClick={() => onEditarArtigo(artigo)}
                          className="btn-card-action edit"
                          title="Carregar este artigo no formulário para editar"
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                          <span>{isCurrentEditing ? 'Editando...' : 'Editar'}</span>
                        </button>

                        <button
                          onClick={() => onExcluirArtigo(artigo)}
                          className="btn-card-action delete"
                          title="Excluir este artigo permanentemente"
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="3 6 5 6 21 6" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" strokeLinecap="round" strokeLinejoin="round"/>
                            <line x1="10" y1="11" x2="10" y2="17" strokeLinecap="round"/>
                            <line x1="14" y1="11" x2="14" y2="17" strokeLinecap="round"/>
                          </svg>
                          <span>Excluir</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
