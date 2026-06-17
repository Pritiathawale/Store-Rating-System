import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/auth/login', { email, password });
      login(res.data);
      if (res.data.role === 'admin') navigate('/admin');
      else if (res.data.role === 'store_owner') navigate('/owner');
      else navigate('/stores');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };



    return (
  <div
    className="container-fluid vh-100 d-flex align-items-center justify-content-center"
    style={{
      background: "linear-gradient(135deg, #eef4ff, #dbeafe)"
    }}
  >
    <div
      className="row shadow-lg overflow-hidden"
      style={{
        width: "900px",
        borderRadius: "20px",
        background: "#fff"
      }}
    >
      {/* Left Side */}
      <div className="col-md-6 p-5">
        <h2 className="fw-bold mb-4 text-primary">
          Store Rating System
        </h2>

        <p className="text-muted mb-4">
          Login to submit ratings, manage stores and view dashboards.
        </p>

        {error && (
          <div className="alert alert-danger">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              className="form-control form-control-lg"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <input
              className="form-control form-control-lg"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="btn btn-primary w-100 btn-lg">
            Login
          </button>
        </form>
      </div>

      {/* Right Side */}
      <div
        className="col-md-6 d-flex flex-column justify-content-center align-items-center text-white p-5"
        style={{
          background:
            "linear-gradient(135deg, #2563eb, #3b82f6)"
        }}
      >
        <div className="text-center">
          <div style={{ fontSize: "60px" }}>
            ⭐
          </div>

          <h2 className="fw-bold mt-3">
            Welcome Back
          </h2>

          <p className="mt-3">
            Rate stores, explore businesses and
            manage everything from one place.
          </p>

          <a
            href="/signup"
            className="btn btn-light mt-3 px-4"
          >
            Create Account
          </a>

          <p className="small mt-4">
            Admin and Store Owner accounts are
            created by the Administrator.
          </p>
        </div>
      </div>
    </div>
  </div>
);

}

//   return (
//     <div className="container mt-5" style={{ maxWidth: 400 }}>
//       <h3 className="mb-3">Login</h3>
//       {error && <div className="alert alert-danger">{error}</div>}
//       <form onSubmit={handleSubmit}>
//         <input className="form-control mb-2" placeholder="Email" value={email}
//           onChange={(e) => setEmail(e.target.value)} required />
//         <input className="form-control mb-2" type="password" placeholder="Password" value={password}
//           onChange={(e) => setPassword(e.target.value)} required />
//         <button className="btn btn-primary w-100">Login</button>
//       </form>
//       <p className="mt-3 text-center">
//         New normal user? <a href="/signup">Sign up here</a>
//       </p>
//       <p className="text-muted text-center small">
//         Admin / Store Owner accounts are created by the Administrator.
//       </p>
//     </div>
//   );
// }
