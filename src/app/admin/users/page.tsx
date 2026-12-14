'use client';

import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit, User } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';

const roleBadge: Record<string, string> = {
  super_admin: 'text-brand-orange-700 bg-brand-orange-100',
  admin: 'text-success bg-success/10',
  editor: 'text-warning bg-warning/10',
};

const statusBadge: Record<string, string> = {
  active: 'text-success bg-success/10 border-success/30',
  inactive: 'text-brand-ink-muted bg-brand-orange-100 border-brand-orange-100',
};

interface UserItem {
  id: number;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
}

interface UserForm {
  name: string;
  email: string;
  password: string;
  role: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState<UserItem | null>(null);
  const [form, setForm] = useState<UserForm>({ name: '', email: '', password: '', role: 'editor' });
  const [saving, setSaving] = useState(false);

  const fetchUsers = () => {
    fetch('/api/users')
      .then((r) => r.json())
      .then((data) => {
        setUsers(Array.isArray(data) ? (data as UserItem[]) : []);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const toggleActive = async (id: number, current: boolean) => {
    await fetch(`/api/users/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isActive: !current }),
    });
    fetchUsers();
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Hapus pengguna ini?')) return;
    await fetch(`/api/users/${id}`, { method: 'DELETE' });
    fetchUsers();
  };

  const openAdd = () => {
    setEditUser(null);
    setForm({ name: '', email: '', password: '', role: 'editor' });
    setShowModal(true);
  };

  const openEdit = (u: UserItem) => {
    setEditUser(u);
    setForm({ name: u.name || '', email: u.email || '', password: '', role: u.role || 'editor' });
    setShowModal(true);
  };

  const handleSave = async () => {
    setSaving(true);
    const url = editUser ? `/api/users/${editUser.id}` : '/api/users';
    const method = editUser ? 'PUT' : 'POST';
    const body: { name: string; email: string; role: string; password?: string } = {
      name: form.name,
      email: form.email,
      role: form.role,
    };
    if (form.password) body.password = form.password;
    if (editUser && !form.password) delete body.password;
    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    setShowModal(false);
    setSaving(false);
    fetchUsers();
  };

  if (loading) return <p className="text-brand-ink-muted py-12 text-center">Memuat...</p>;

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-bold text-brand-orange-600 uppercase tracking-wider">
            Ringkasan Sistem
          </p>
          <h1 className="font-heading text-2xl font-bold text-brand-ink mt-1">Pengguna</h1>
          <p className="text-sm text-brand-ink-muted mt-1">{users.length} pengguna</p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="flex items-center gap-2 bg-brand-orange-600 hover:bg-brand-orange-700 text-white px-4 py-2.5 rounded-[1rem] text-sm font-semibold transition-colors"
        >
          <Plus aria-hidden="true" className="w-4 h-4" /> Tambah Pengguna
        </button>
      </div>

      <div className="bg-white border border-brand-orange-100 rounded-[1.618rem] overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-brand-bg border-b border-brand-orange-100">
            <tr>
              <th className="text-left px-5 py-3 text-xs font-semibold text-brand-ink-muted uppercase tracking-wider">
                Pengguna
              </th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-brand-ink-muted uppercase tracking-wider">
                Role
              </th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-brand-ink-muted uppercase tracking-wider">
                Status
              </th>
              <th className="text-right px-5 py-3 text-xs font-semibold text-brand-ink-muted uppercase tracking-wider">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-orange-100">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-brand-bg">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-brand-orange-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
                      {(u.name || '?')[0].toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium text-brand-ink">{u.name}</p>
                      <p className="text-xs text-brand-ink-muted">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`text-xs font-medium px-2.5 py-1 rounded-[0.618rem] border ${roleBadge[u.role] || 'text-brand-ink-muted bg-brand-orange-100'}`}
                  >
                    {u.role}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <button
                    type="button"
                    aria-pressed={u.isActive}
                    aria-label={`${u.isActive ? 'Nonaktifkan' : 'Aktifkan'} ${u.name}`}
                    onClick={() => toggleActive(u.id, u.isActive)}
                    className={`text-xs font-medium px-2.5 py-1 rounded-[0.618rem] border cursor-pointer transition-colors ${u.isActive ? statusBadge.active : statusBadge.inactive}`}
                  >
                    {u.isActive ? 'Aktif' : 'Nonaktif'}
                  </button>
                </td>
                <td className="px-5 py-4 text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      aria-label={`Edit ${u.name}`}
                      onClick={() => openEdit(u)}
                      className="p-2 border border-brand-orange-100 rounded-[0.618rem] text-brand-ink-muted hover:text-brand-orange-600 hover:border-brand-orange-600/50 transition-colors"
                    >
                      <Edit aria-hidden="true" className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Hapus ${u.name}`}
                      onClick={() => handleDelete(u.id)}
                      className="p-2 border border-brand-orange-100 rounded-[0.618rem] text-brand-ink-muted hover:text-danger hover:border-danger/40 transition-colors"
                    >
                      <Trash2 aria-hidden="true" className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && (
          <div className="py-12 text-center">
            <User className="w-10 h-10 text-brand-orange-200 mx-auto mb-2" />
            <p className="text-brand-ink-muted">Tidak ada pengguna ditemukan.</p>
          </div>
        )}
      </div>

      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editUser ? 'Edit Pengguna' : 'Tambah Pengguna'}</DialogTitle>
          </DialogHeader>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleSave();
            }}
          >
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="user-1"
                  className="block text-xs font-semibold text-brand-ink-muted uppercase tracking-wider mb-1.5"
                >
                  Nama
                </label>
                <Input
                  id="user-1"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Nama lengkap"
                />
              </div>
              <div>
                <label
                  htmlFor="user-2"
                  className="block text-xs font-semibold text-brand-ink-muted uppercase tracking-wider mb-1.5"
                >
                  Email
                </label>
                <Input
                  id="user-2"
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  autoCapitalize="none"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="email@contoh.com"
                />
              </div>
              <div>
                <label
                  htmlFor="user-3"
                  className="block text-xs font-semibold text-brand-ink-muted uppercase tracking-wider mb-1.5"
                >
                  Password{' '}
                  {editUser && (
                    <span className="normal-case font-normal">(kosongkan jika tidak diubah)</span>
                  )}
                </label>
                <Input
                  id="user-3"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required={!editUser}
                  value={form.password}
                  onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                  placeholder={editUser ? '••••••••' : 'Password'}
                />
              </div>
              <div>
                <label
                  htmlFor="user-4"
                  className="block text-xs font-semibold text-brand-ink-muted uppercase tracking-wider mb-1.5"
                >
                  Role
                </label>
                <select
                  id="user-4"
                  name="role"
                  value={form.role}
                  onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-[1rem] border border-brand-orange-100 bg-brand-bg text-brand-ink text-sm focus:outline-none focus:border-brand-orange-600 focus:ring-1 focus:ring-brand-orange-600 transition-colors"
                >
                  <option value="editor">Editor</option>
                  <option value="admin">Admin</option>
                  <option value="super_admin">Super Admin</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded-[1rem] border border-brand-orange-100 text-sm font-medium text-brand-ink-muted hover:bg-brand-bg transition-colors"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 rounded-[1rem] bg-brand-orange-600 hover:bg-brand-orange-700 text-white text-sm font-semibold transition-colors disabled:opacity-50"
              >
                {saving ? 'Menyimpan...' : editUser ? 'Simpan' : 'Tambah'}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
