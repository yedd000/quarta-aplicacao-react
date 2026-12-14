export default function Lista({ tarefas, aoAlternarConclusao, aoRemoverTarefa }) {
  if (tarefas.length === 0) {
    return <p>Nenhuma tarefa cadastrada no momento.</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {tarefas.map((tarefa) => (
        <li
          key={tarefa.id}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginBottom: '0.5rem',
          }}
        >
          <input
            type="checkbox"
            checked={tarefa.concluida}
            onChange={() => aoAlternarConclusao(tarefa.id)}
          />
          <span
            style={{
              textDecoration: tarefa.concluida ? 'line-through' : 'none',
              flex: 1,
            }}
          >
            {tarefa.titulo}
          </span>
          <button type="button" onClick={() => aoRemoverTarefa(tarefa.id)}>
            Excluir
          </button>
        </li>
      ))}
    </ul>
  );
}