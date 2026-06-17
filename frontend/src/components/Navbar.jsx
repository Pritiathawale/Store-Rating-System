import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  if (!auth) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const homePath = auth.role === 'admin' ? '/admin' : auth.role === 'store_owner' ? '/owner' : '/stores';

  return (
    <nav className="navbar navbar-dark bg-dark px-3 mb-3">
      <a className="navbar-brand" href={homePath}>
        Store Rating App — {auth.name} ({auth.role})
      </a>
      <div>
        <a className="btn btn-outline-light btn-sm me-2" href="/update-password">Change Password</a>
        <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}
