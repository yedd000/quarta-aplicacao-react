import { useState } from 'react';

export default function Formulario({ aoAdicionarTarefa }) {
  const [titulo, setTitulo] = useState('');
  const [erro, setErro] = useState('');

  function handleSubmit(evento) {
    evento.preventDefault();

    if (!titulo.trim()) {
      setErro('Digite uma tarefa antes de adicionar.');
      return;
    }

    aoAdicionarTarefa(titulo.trim());
    setTitulo('');
    setErro('');
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
      <input
        type="text"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        placeholder="Nova tarefa..."
      />
      <button type="submit" style={{ marginLeft: '0.5rem' }}>
        Adicionar
      </button>
      {erro && <p style={{ color: 'crimson', margin: '0.25rem 0 0' }}>{erro}</p>}
    </form>
  );
}