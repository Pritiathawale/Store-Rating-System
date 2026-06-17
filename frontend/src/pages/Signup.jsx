import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', address: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/auth/signup', form);
      setSuccess('Signup successful! Redirecting to login...');
      setTimeout(() => navigate('/login'), 1200);
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: 450 }}>
      <h3 className="mb-3">Sign Up</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}
      <form onSubmit={handleSubmit}>
        <label className="form-label">Name (20-60 characters)</label>
        <input className="form-control mb-2" name="name" value={form.name} onChange={handleChange} required />

        <label className="form-label">Email</label>
        <input className="form-control mb-2" type="email" name="email" value={form.email} onChange={handleChange} required />

        <label className="form-label">Address (max 400 characters)</label>
        <textarea className="form-control mb-2" name="address" value={form.address} onChange={handleChange} />

        <label className="form-label">Password (8-16 chars, 1 uppercase, 1 special character)</label>
        <input className="form-control mb-3" type="password" name="password" value={form.password} onChange={handleChange} required />

        <button className="btn btn-primary w-100">Sign Up</button>
      </form>
      <p className="mt-3 text-center">
        Already have an account? <a href="/login">Login</a>
      </p>
    </div>
  );
}
