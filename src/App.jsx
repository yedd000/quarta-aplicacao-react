import { useState, useEffect } from 'react';
import ExemploLifting from './components/ExemploLifting';
import Formulario from './components/Formulario';
import Lista from './components/Lista';

export default function App() {
  const [tarefas, setTarefas] = useState([
    { id: 1, titulo: 'Estudar Lifting State Up', concluida: true },
    { id: 2, titulo: 'Implementar useEffect com cleanup', concluida: false },
  ]);

  const [segundosAbertos, setSegundosAbertos] = useState(0);

  // Parte 2: Efeito colateral para atualizar o título da aba do navegador
  useEffect(() => {
    const pendentes = tarefas.filter((tarefa) => !tarefa.concluida).length;
    document.title =
      pendentes === 1
        ? '1 tarefa pendente'
        : `${pendentes} tarefas pendentes`;
  }, [tarefas]);

  // Parte 3: Efeito colateral com timer e cleanup obrigatório
  useEffect(() => {
    const intervalo = setInterval(() => {
      setSegundosAbertos((segundosAnteriores) => segundosAnteriores + 1);
    }, 1000);

    // Função de limpeza (cleanup) executada ao desmontar o componente
    return () => {
      clearInterval(intervalo);
    };
  }, []);

  function adicionarTarefa(titulo) {
    const novaTarefa = {
      id: Date.now(),
      titulo,
      concluida: false,
    };
    setTarefas((listaAtual) => [...listaAtual, novaTarefa]);
  }

  function alternarConclusao(id) {
    setTarefas((listaAtual) =>
      listaAtual.map((tarefa) =>
        tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
      )
    );
  }

  function removerTarefa(id) {
    setTarefas((listaAtual) => listaAtual.filter((tarefa) => tarefa.id !== id));
  }

  return (
    <main style={{ maxWidth: '600px', margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h1>Atividade React: Estado e Efeitos Colaterais</h1>

      <p>
        <strong>Tempo de página aberta:</strong> {segundosAbertos}s
      </p>

      {/* Parte 1 */}
      <ExemploLifting />

      {/* Parte 2 */}
      <section style={{ border: '1px solid #ccc', padding: '1rem' }}>
        <h2>Parte 2: Gerenciador de Tarefas</h2>
        <Formulario aoAdicionarTarefa={adicionarTarefa} />
        <Lista
          tarefas={tarefas}
          aoAlternarConclusao={alternarConclusao}
          aoRemoverTarefa={removerTarefa}
        />
      </section>
    </main>
  );
}