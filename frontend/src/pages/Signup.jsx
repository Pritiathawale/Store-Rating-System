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
 <div
  className="container py-4"
  style={{ maxWidth: "1000px" }}
>
    <div className="card shadow-lg border-0">
      <div className="row g-0">

        {/* Left Panel */}
        <div className="col-md-5 bg-primary text-white d-flex flex-column justify-content-center p-5">
          <div className="text-center">
            <h1>⭐</h1>

            <h2 className="fw-bold">
              Join Store Rating
            </h2>

            <p className="mt-3">
              Create your account and start rating stores,
              viewing reviews and exploring businesses.
            </p>

            <a href="/login" className="btn btn-light mt-3">
              Login
            </a>
          </div>
        </div>

        {/* Right Panel */}
        <div className="col-md-7 p-5">

          <h2 className="fw-bold text-primary mb-4">
            Create Account
          </h2>

          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

          {success && (
            <div className="alert alert-success">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label">
                Full Name
              </label>

              <input
                className="form-control"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="20-60 characters"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Email
              </label>

              <input
                className="form-control"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter email"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Address
              </label>

              <textarea
                className="form-control"
                rows="3"
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Enter address"
              />
            </div>

            <div className="mb-4">
              <label className="form-label">
                Password
              </label>

              <input
                className="form-control"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="8-16 chars, 1 uppercase, 1 special char"
                required
              />
            </div>

            <button className="btn btn-primary w-100">
              Create Account
            </button>

          </form>

          <div className="text-center mt-3">
            Already have an account?{" "}
            <a href="/login">
              Login
            </a>
          </div>

        </div>

      </div>
    </div>
  </div>
);
}

  // return (
  //   <div className="container mt-5" style={{ maxWidth: 450 }}>
  //     <h3 className="mb-3">Sign Up</h3>
  //     {error && <div className="alert alert-danger">{error}</div>}
  //     {success && <div className="alert alert-success">{success}</div>}
  //     <form onSubmit={handleSubmit}>
  //       <label className="form-label">Name (20-60 characters)</label>
  //       <input className="form-control mb-2" name="name" value={form.name} onChange={handleChange} required />

  //       <label className="form-label">Email</label>
  //       <input className="form-control mb-2" type="email" name="email" value={form.email} onChange={handleChange} required />

        {/* <label className="form-label">Address (max 400 characters)</label>
        <textarea className="form-control mb-2" name="address" value={form.address} onChange={handleChange} />

        <label className="form-label">Password (8-16 chars, 1 uppercase, 1 special character)</label>
        <input className="form-control mb-3" type="password" name="password" value={form.password} onChange={handleChange} required /> */}

        {/* <button className="btn btn-primary w-100">Sign Up</button>
      </form>
      <p className="mt-3 text-center">
        Already have an account? <a href="/login">Login</a>
      </p>
    </div>
  ); */}
