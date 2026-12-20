import type { Task } from '../types';

interface Props {
  tasks: Task[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export function TaskList({ tasks, onToggle, onDelete }: Props) {
  if (tasks.length === 0) return <p className="hint">Belum ada task.</p>;
  return (
    <ul className="tasks">
      {tasks.map((t) => (
        <li key={t.id} className={t.done ? 'done' : ''}>
          <input type="checkbox" checked={t.done} onChange={() => onToggle(t.id)} />
          <div className="task-body">
            <strong>{t.title}</strong>
            {t.description && <p>{t.description}</p>}
          </div>
          <span className={`badge ${t.priority}`}>{t.priority}</span>
          <button type="button" className="link" onClick={() => onDelete(t.id)}>
            Hapus
          </button>
        </li>
      ))}
    </ul>
  );
}
