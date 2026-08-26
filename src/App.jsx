import { useState, useEffect } from 'react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { supabase } from './supabaseClient';

function App() {
  const [titulo, setTitulo] = useState('');
  const [resumo, setResumo] = useState('');
  const [categoria, setCategoria] = useState('');
  const [conteudo, setConteudo] = useState('');
  const [mensagem, setMensagem] = useState('');
  
  // 1. Novas ferramentas para a lista e para edição
  const [artigos, setArtigos] = useState([]);
  const [editandoId, setEditandoId] = useState(null);

  // 2. Carrega os artigos assim que você abre o site
  useEffect(() => {
    carregarArtigos();
  }, []);

  const carregarArtigos = async () => {
    const { data, error } = await supabase.from('artigos').select('*').order('id', { ascending: false });
    if (!error) setArtigos(data);
  };

  const salvarArtigo = async (e) => {
    e.preventDefault();
    setMensagem('Salvando...');

    if (editandoId) {
      // MODO EDIÇÃO: Atualiza o artigo existente
      const { error } = await supabase
        .from('artigos')
        .update({ titulo, resumo, categoria, conteudo })
        .eq('id', editandoId);
        
      if (error) setMensagem(`Erro: ${error.message}`);
      else {
        setMensagem('Artigo atualizado com sucesso!');
        setEditandoId(null); // Sai do modo de edição
      }
    } else {
      // MODO CRIAÇÃO: Salva um novo
      const { error } = await supabase
        .from('artigos')
        .insert([{ titulo, resumo, categoria, conteudo }]);
        
      if (error) setMensagem(`Erro: ${error.message}`);
      else setMensagem('Artigo salvo com sucesso!');
    }

    // Limpa os campos e recarrega a vitrine
    setTitulo(''); setResumo(''); setCategoria(''); setConteudo('');
    carregarArtigos();
  };

  // 3. Função do botão Editar (puxa os dados de volta pro formulário)
  const editarArtigo = (artigo) => {
    setTitulo(artigo.titulo);
    setResumo(artigo.resumo);
    setCategoria(artigo.categoria);
    setConteudo(artigo.conteudo);
    setEditandoId(artigo.id);
    window.scrollTo(0, 0); // Joga a tela pro topo automaticamente
  };

  // 4. Função do botão Excluir (apaga do banco)
  const excluirArtigo = async (id) => {
    if(window.confirm('Tem certeza que deseja excluir este artigo?')) {
      await supabase.from('artigos').delete().eq('id', id);
      carregarArtigos(); // Recarrega a vitrine sem o artigo apagado
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Gestão de Artigos - Minha Saúde Feminina</h2>
      
      {mensagem && <p style={{ color: 'green', fontWeight: 'bold' }}>{mensagem}</p>}

      <form onSubmit={salvarArtigo} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '50px' }}>
        <input type="text" placeholder="Título do Artigo" value={titulo} onChange={(e) => setTitulo(e.target.value)} required style={{ padding: '10px', fontSize: '16px' }} />
        <input type="text" placeholder="Resumo (ex: Descubra como funciona o ciclo menstrual)" value={resumo} onChange={(e) => setResumo(e.target.value)} required style={{ padding: '10px', fontSize: '16px' }} />
        <input type="text" placeholder="Categoria (ex: Saúde, Bem-estar)" value={categoria} onChange={(e) => setCategoria(e.target.value)} required style={{ padding: '10px', fontSize: '16px' }} />

        <div style={{ backgroundColor: '#fff' }}>
          <ReactQuill theme="snow" value={conteudo} onChange={setConteudo} style={{ height: '250px', marginBottom: '40px' }} />
        </div>

        {/* O botão muda de cor e de texto se você estiver editando */}
        <button type="submit" style={{ padding: '15px', backgroundColor: editandoId ? '#8A72C1' : '#B55A7D', color: '#fff', fontSize: '16px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          {editandoId ? 'Atualizar Artigo' : 'Publicar Artigo'}
        </button>
      </form>

      {/* BLOCO NOVO: A VITRINE DE ARTIGOS */}
      <h3>Artigos Publicados</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {artigos.map((artigo) => (
          <div key={artigo.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px', backgroundColor: '#fdfdfd' }}>
            <h4 style={{ margin: '0 0 8px 0', color: '#B55A7D' }}>{artigo.titulo}</h4>
            <p style={{ margin: '0 0 15px 0', fontSize: '14px', color: '#666' }}>{artigo.resumo} - <strong>({artigo.categoria})</strong></p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => editarArtigo(artigo)} style={{ padding: '8px 15px', backgroundColor: '#8A72C1', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Editar
              </button>
              <button onClick={() => excluirArtigo(artigo.id)} style={{ padding: '8px 15px', backgroundColor: '#e74c3c', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Excluir
              </button>
            </div>
          </div>
        ))}
      </div>
      
    </div>
  );
}

export default App;