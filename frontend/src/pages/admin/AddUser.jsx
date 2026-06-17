import { useState } from 'react';
import api from '../../api/axios';

export default function AddUser() {
  const [form, setForm] = useState({ name: '', email: '', address: '', password: '', role: 'normal' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    try {
      const res = await api.post('/admin/users', form);
      setSuccess(`User created (id: ${res.data.userId})`);
      setForm({ name: '', email: '', address: '', password: '', role: 'normal' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create user');
    }
  };

  return (
    <div className="container" style={{ maxWidth: 450 }}>
      <h3 className="mb-3">Add User (Normal / Admin / Store Owner)</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}
      <form onSubmit={handleSubmit}>
        <label className="form-label">Name (20-60 characters)</label>
        <input className="form-control mb-2" name="name" value={form.name} onChange={handleChange} required />

        <label className="form-label">Email</label>
        <input className="form-control mb-2" type="email" name="email" value={form.email} onChange={handleChange} required />

        <label className="form-label">Address (max 400 characters)</label>
        <textarea className="form-control mb-2" name="address" value={form.address} onChange={handleChange} />

        <label className="form-label">Password (8-16 chars, 1 uppercase, 1 special char)</label>
        <input className="form-control mb-2" type="password" name="password" value={form.password} onChange={handleChange} required />

        <label className="form-label">Role</label>
        <select className="form-select mb-3" name="role" value={form.role} onChange={handleChange}>
          <option value="normal">Normal User</option>
          <option value="admin">Admin</option>
          <option value="store_owner">Store Owner</option>
        </select>

        <button className="btn btn-primary w-100">Create User</button>
      </form>
    </div>
  );
}
