import { useState, useEffect, useRef } from 'react';
import { supabase } from './supabaseClient';
import Preloader from './components/Preloader';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import DashboardView from './components/DashboardView';
import ArticlesView from './components/ArticlesView';
import Toast from './components/Toast';
import DeleteModal from './components/DeleteModal';
import './App.css';

function App() {
  // Preloader state
  const [showPreloader, setShowPreloader] = useState(true);

  // View state: 'dashboard' | 'articles'
  const [activeView, setActiveView] = useState('dashboard');

  // Supabase Data states
  const [artigos, setArtigos] = useState([]);
  const [userCount, setUserCount] = useState(null);
  const [supabaseConnected, setSupabaseConnected] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Form states (100% mantidos da lógica original)
  const [titulo, setTitulo] = useState('');
  const [resumo, setResumo] = useState('');
  const [categoria, setCategoria] = useState('');
  const [conteudo, setConteudo] = useState('');
  const [editandoId, setEditandoId] = useState(null);

  // Toast feedback state
  const [toast, setToast] = useState({ message: '', type: 'success' });

  // Delete Modal state
  const [articleToDelete, setArticleToDelete] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // Carrega os artigos e contagem de usuárias na inicialização
  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = async () => {
    setIsRefreshing(true);
    await Promise.all([carregarArtigos(), carregarUsuarios()]);
    setIsRefreshing(false);
  };

  const carregarArtigos = async () => {
    try {
      const { data, error } = await supabase
        .from('artigos')
        .select('*')
        .order('id', { ascending: false });

      if (error) {
        console.error('Erro ao carregar artigos:', error);
        setSupabaseConnected(false);
      } else {
        setArtigos(data || []);
        setSupabaseConnected(true);
      }
    } catch (err) {
      console.error('Erro inesperado no Supabase:', err);
      setSupabaseConnected(false);
    }
  };

  const carregarUsuarios = async () => {
    try {
      const { count, error } = await supabase
        .from('usuarios')
        .select('*', { count: 'exact', head: true });

      if (!error && count !== null) {
        setUserCount(count);
      } else {
        // Fallback gracioso caso tabela não possua registros ou permissões
        setUserCount(0);
      }
    } catch {
      setUserCount(0);
    }
  };

  // 100% da lógica original de inserção e atualização
  const salvarArtigo = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      if (editandoId) {
        // MODO EDIÇÃO: Atualiza o artigo existente
        const { error } = await supabase
          .from('artigos')
          .update({ titulo, resumo, categoria, conteudo })
          .eq('id', editandoId);

        if (error) {
          setToast({ message: `Erro ao atualizar: ${error.message}`, type: 'error' });
        } else {
          setToast({ message: 'Artigo atualizado com sucesso!', type: 'success' });
          setEditandoId(null);
          limparFormulario();
          await carregarArtigos();
        }
      } else {
        // MODO CRIAÇÃO: Salva um novo artigo
        const { error } = await supabase
          .from('artigos')
          .insert([{ titulo, resumo, categoria, conteudo }]);

        if (error) {
          setToast({ message: `Erro ao salvar: ${error.message}`, type: 'error' });
        } else {
          setToast({ message: 'Artigo salvo e publicado com sucesso!', type: 'success' });
          limparFormulario();
          await carregarArtigos();
        }
      }
    } catch (err) {
      setToast({ message: `Erro inesperado: ${err.message}`, type: 'error' });
    } finally {
      setIsSaving(false);
    }
  };

  const limparFormulario = () => {
    setTitulo('');
    setResumo('');
    setCategoria('');
    setConteudo('');
  };

  const cancelarEdicao = () => {
    setEditandoId(null);
    limparFormulario();
    setToast({ message: 'Modo de edição cancelado.', type: 'info' });
  };

  // Função do botão Editar
  const editarArtigo = (artigo) => {
    setTitulo(artigo.titulo || '');
    setResumo(artigo.resumo || '');
    setCategoria(artigo.categoria || '');
    setConteudo(artigo.conteudo || '');
    setEditandoId(artigo.id);
    setActiveView('articles');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Abertura do modal de exclusão
  const abrirConfirmacaoExclusao = (artigo) => {
    setArticleToDelete(artigo);
    setIsDeleteModalOpen(true);
  };

  const fecharModalExclusao = () => {
    setIsDeleteModalOpen(false);
    setArticleToDelete(null);
  };

  // Função do botão Excluir (apaga do banco Supabase)
  const confirmarExclusao = async () => {
    if (!articleToDelete) return;

    setIsDeleting(true);
    try {
      const { error } = await supabase
        .from('artigos')
        .delete()
        .eq('id', articleToDelete.id);

      if (error) {
        setToast({ message: `Erro ao excluir: ${error.message}`, type: 'error' });
      } else {
        setToast({ message: 'Artigo excluído com sucesso!', type: 'success' });
        if (editandoId === articleToDelete.id) {
          cancelarEdicao();
        }
        await carregarArtigos();
      }
    } catch (err) {
      setToast({ message: `Erro ao excluir: ${err.message}`, type: 'error' });
    } finally {
      setIsDeleting(false);
      fecharModalExclusao();
    }
  };

  const iniciarNovoArtigo = () => {
    if (editandoId) {
      setEditandoId(null);
      limparFormulario();
    }
    setActiveView('articles');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="admin-layout-container">
      {/* 1. Preloader GSAP */}
      {showPreloader && (
        <Preloader onComplete={() => setShowPreloader(false)} />
      )}

      {/* 2. Barra Lateral Fixa (Sidebar) */}
      <Sidebar
        activeView={activeView}
        setActiveView={setActiveView}
        onNewArticle={iniciarNovoArtigo}
        onReplayPreloader={() => setShowPreloader(true)}
        articleCount={artigos.length}
        supabaseConnected={supabaseConnected}
      />

      {/* 3. Área Principal */}
      <div className="admin-main-wrapper">
        {/* Cabeçalho Superior */}
        <Topbar
          activeView={activeView}
          onNewArticle={iniciarNovoArtigo}
          onRefresh={carregarDados}
          isRefreshing={isRefreshing}
          supabaseConnected={supabaseConnected}
        />

        {/* Conteúdo Dinâmico com base na aba ativa */}
        <main className="admin-content-area">
          {activeView === 'dashboard' ? (
            <DashboardView
              artigos={artigos}
              userCount={userCount}
              onEditArticle={editarArtigo}
              onDeleteArticle={abrirConfirmacaoExclusao}
              onNavigateToArticles={() => setActiveView('articles')}
              onNewArticle={iniciarNovoArtigo}
            />
          ) : (
            <ArticlesView
              artigos={artigos}
              titulo={titulo}
              setTitulo={setTitulo}
              resumo={resumo}
              setResumo={setResumo}
              categoria={categoria}
              setCategoria={setCategoria}
              conteudo={conteudo}
              setConteudo={setConteudo}
              editandoId={editandoId}
              onCancelarEdicao={cancelarEdicao}
              onSalvarArtigo={salvarArtigo}
              onEditarArtigo={editarArtigo}
              onExcluirArtigo={abrirConfirmacaoExclusao}
              isSaving={isSaving}
            />
          )}
        </main>
      </div>

      {/* 4. Notificações Toast com GSAP */}
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />

      {/* 5. Modal de Confirmação de Exclusão */}
      <DeleteModal
        isOpen={isDeleteModalOpen}
        article={articleToDelete}
        onConfirm={confirmarExclusao}
        onCancel={fecharModalExclusao}
        isDeleting={isDeleting}
      />
    </div>
  );
}

export default App;