import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../api/axios';

export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    api.get(`/admin/users/${id}`).then((res) => setUser(res.data));
  }, [id]);

  if (!user) return <div className="container">Loading...</div>;

  return (
    <div className="container" style={{ maxWidth: 500 }}>
      <h3 className="mb-3">User Details</h3>
      <table className="table table-bordered">
        <tbody>
          <tr><th>Name</th><td>{user.name}</td></tr>
          <tr><th>Email</th><td>{user.email}</td></tr>
          <tr><th>Address</th><td>{user.address}</td></tr>
          <tr><th>Role</th><td>{user.role}</td></tr>
          {user.role === 'store_owner' && <tr><th>Store Rating</th><td>{user.rating}</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
