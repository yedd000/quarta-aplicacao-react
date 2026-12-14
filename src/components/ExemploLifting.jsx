import { useState } from 'react';

// Irmão 1: Recebe o valor e a função de atualização via props
function CampoEntrada({ texto, aoAlterarTexto }) {
  return (
    <div>
      <label htmlFor="campo-guiado">Digite um nome (mín. 3 caracteres): </label>
      <input
        id="campo-guiado"
        type="text"
        value={texto}
        onChange={(e) => aoAlterarTexto(e.target.value)}
        placeholder="Ex: Maria"
      />
    </div>
  );
}

// Irmão 2: Recebe o mesmo estado via props para exibir e validar
function PainelValidacao({ texto }) {
  const textoLimpo = texto.trim();
  const valido = textoLimpo.length >= 3;

  return (
    <p style={{ color: valido ? 'green' : 'crimson' }}>
      {textoLimpo.length === 0
        ? 'Aguardando digitação...'
        : valido
        ? `Nome válido: "${textoLimpo}"`
        : 'Erro: o nome precisa ter pelo menos 3 caracteres.'}
    </p>
  );
}

// Componente Pai que centraliza o estado compartilhado
export default function ExemploLifting() {
  const [nome, setNome] = useState('');

  return (
    <section style={{ border: '1px solid #ccc', padding: '1rem', marginBottom: '1.5rem' }}>
      <h2>Parte 1: Lifting State Up e Validação</h2>
      <CampoEntrada texto={nome} aoAlterarTexto={setNome} />
      <PainelValidacao texto={nome} />
    </section>
  );
}