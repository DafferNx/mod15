import { useCallback, useEffect, useState } from 'react';
import { API_URL, clearSession, loadSession, saveSession } from './api';
import { LoginForm } from './components/LoginForm';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import type { Task } from './types';

export default function App() {
  const [session, setSession] = useState(loadSession);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState<string | null>(null);

  const logout = useCallback(() => {
    clearSession();
    setSession(null);
    setTasks([]);
  }, []);

  const authFetch = useCallback(
    async (path: string, init: RequestInit = {}) => {
      const res = await fetch(`${API_URL}${path}`, {
        ...init,
        headers: { ...init.headers, Authorization: `Bearer ${session?.token}` },
      });
      if (res.status === 401) logout();
      return res;
    },
    [session, logout],
  );

  useEffect(() => {
    if (!session) return;
    authFetch('/tasks')
      .then((res) => (res.ok ? res.json() : []))
      .then(setTasks)
      .catch(() => setError('Backend tidak dapat dihubungi'));
  }, [session, authFetch]);

  function handleLogin(token: string, username: string) {
    saveSession(token, username);
    setSession({ token, username });
  }

  async function toggleTask(id: number) {
    const res = await authFetch(`/tasks/${id}/toggle`, { method: 'PATCH' });
    if (res.ok) {
      const updated: Task = await res.json();
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    }
  }

  async function deleteTask(id: number) {
    const res = await authFetch(`/tasks/${id}`, { method: 'DELETE' });
    if (res.ok) setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <main className="container">
      <header>
        <h1>Task Manager</h1>
        {session && (
          <div>
            <span className="hint">Masuk sebagai {session.username}</span>{' '}
            <button type="button" className="link" onClick={logout}>
              Keluar
            </button>
          </div>
        )}
      </header>

      {!session ? (
        <LoginForm onLogin={handleLogin} />
      ) : (
        <>
          <TaskForm
            token={session.token}
            onCreated={(t) => setTasks((prev) => [...prev, t])}
            onUnauthorized={logout}
          />
          {error && <p className="error">{error}</p>}
          <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
        </>
      )}
    </main>
  );
}
