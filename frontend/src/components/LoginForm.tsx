import { useState, type FormEvent } from 'react';
import { API_URL } from '../api';

interface Props {
  onLogin: (token: string, username: string) => void;
}

export function LoginForm({ onLogin }: Props) {
  const [username, setUsername] = useState('demo');
  const [password, setPassword] = useState('demo123');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) {
        setError('Username atau password salah');
        return;
      }
      const data = await res.json();
      onLogin(data.access_token, data.username);
    } catch {
      setError('Backend tidak dapat dihubungi');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Login</h2>
      <label>
        Username
        <input value={username} onChange={(e) => setUsername(e.target.value)} />
      </label>
      <label>
        Password
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      {error && <p className="error">{error}</p>}
      <button type="submit" disabled={loading}>
        {loading ? 'Masuk...' : 'Masuk'}
      </button>
      <p className="hint">Akun demo: demo / demo123</p>
    </form>
  );
}
