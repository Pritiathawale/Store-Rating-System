import { useState } from 'react';
import api from '../api/axios';

export default function UpdatePassword() {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      const res = await api.put('/auth/update-password', { oldPassword, newPassword });
      setMessage(res.data.message);
      setOldPassword('');
      setNewPassword('');
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div className="container" style={{ maxWidth: 400 }}>
      <h3 className="mb-3">Update Password</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" type="password" placeholder="Old password"
          value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} required />
        <input className="form-control mb-3" type="password" placeholder="New password (8-16 chars, 1 uppercase, 1 special char)"
          value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
        <button className="btn btn-primary w-100">Update Password</button>
      </form>
    </div>
  );
}
