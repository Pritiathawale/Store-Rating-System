import { useState } from 'react';
import api from '../../api/axios';

export default function AddStore() {
  const [form, setForm] = useState({ name: '', email: '', address: '', ownerId: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    try {
      const res = await api.post('/admin/stores', form);
      setSuccess(`Store created (id: ${res.data.storeId})`);
      setForm({ name: '', email: '', address: '', ownerId: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create store');
    }
  };

  return (
    <div className="container" style={{ maxWidth: 450 }}>
      <h3 className="mb-3">Add Store</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}
      <form onSubmit={handleSubmit}>
        <label className="form-label">Store Name</label>
        <input className="form-control mb-2" name="name" value={form.name} onChange={handleChange} required />

        <label className="form-label">Store Email</label>
        <input className="form-control mb-2" type="email" name="email" value={form.email} onChange={handleChange} required />

        <label className="form-label">Address (max 400 characters)</label>
        <textarea className="form-control mb-2" name="address" value={form.address} onChange={handleChange} />

        <label className="form-label">Owner User ID (optional)</label>
        <input className="form-control mb-1" name="ownerId" value={form.ownerId} onChange={handleChange} />
        <p className="text-muted small mb-3">
          Must be the numeric ID of a user created with role "Store Owner" in Add User. Check the
          Users list to find their ID.
        </p>

        <button className="btn btn-primary w-100">Create Store</button>
      </form>
    </div>
  );
}
