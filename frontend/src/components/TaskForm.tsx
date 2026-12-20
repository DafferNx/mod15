import { useState, type FormEvent } from 'react';
import { API_URL } from '../api';
import type { Priority, Task } from '../types';

interface Props {
  token: string;
  onCreated: (task: Task) => void;
  onUnauthorized: () => void;
}

export function TaskForm({ token, onCreated, onUnauthorized }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  // ===== Jurnal Tugas 2: tambahkan state loading, error, reason =====
  // ===== dan fungsi handleSuggest() di sini.                    =====

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaveError(null);
    try {
      const res = await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, description, priority }),
      });
      if (res.status === 401) {
        onUnauthorized();
        return;
      }
      if (!res.ok) {
        setSaveError('Gagal menyimpan. Judul minimal 3 karakter.');
        return;
      }
      onCreated(await res.json());
      setTitle('');
      setDescription('');
      setPriority('medium');
    } catch {
      setSaveError('Backend tidak dapat dihubungi');
    } finally {
      setSaving(false);
    }
  }

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reason, setReason] = useState<string | null>(null);
  async function handleSuggest() {
    // TODO 1: jika judul kurang dari 3 karakter,
    // setError('Isi judul minimal 3 karakter') lalu return
    // TODO 2: set loading true, kosongkan error dan reason
    if(title.length < 3){
      setError('Isi judul minimal 3 karakter');
      return;
    }

    setLoading(true);
    setError(null);
    setReason(null);

    try {
      // TODO 3: 
      const res = await fetch(`${API_URL}/ai/suggest-priority`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json',
      Authorization: `Bearer ${token}` },
      body: JSON.stringify({ title, description }),
      });
      
      // TODO 4: jika res.ok false,
      // setError('Saran AI sedang tidak tersedia') lalu return
      if(!res.ok){
        setError('Saran AI sedang tidak tersedia');
        return;
      }
      
      // TODO 5: const data = await res.json();
      // setPriority(data.priority) 
      // setReason(data.reason)
      const data = await res.json();
      setPriority(data.priority) ;
      setReason(data.reason);
    } catch {
      // TODO 6: backend mati atau jaringan putus:
      // setError('Saran AI sedang tidak tersedia')
      setError('Saran AI sedang tidak tersedia');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Tambah Task</h2>
      <label>
        Judul
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
      </label>
      <label>
        Deskripsi
        <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
      </label>

      {/* ===== Jurnal Tugas 2: tombol "Saran Prioritas AI" dan pesan error di sini ===== */}
      <button type="button" onClick={handleSuggest} disabled={loading}>
        {loading ? 'Meminta saran...' : 'Saran Prioritas AI'}
      </button>
      {error && <p>{error}</p>}

      <label>
        Prioritas
        <select value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
        </select>
      </label>

      {/* ===== Jurnal Tugas 2 (TODO 7): tampilkan "Saran AI (bisa Anda ubah)" di sini ===== */}
      {reason && <p>Saran AI (bisa Anda ubah): {reason}</p>}

      {saveError && <p className="error">{saveError}</p>}
      <button type="submit" disabled={saving}>
        {saving ? 'Menyimpan...' : 'Tambah Task'}
      </button>
    </form>
  );
}
