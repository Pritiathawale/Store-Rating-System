import { useEffect, useState } from 'react';
import api from '../../api/axios';

export default function OwnerDashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/store-owner/dashboard')
      .then((res) => setData(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load dashboard'));
  }, []);

  if (error) return <div className="container"><div className="alert alert-warning">{error}</div></div>;
  if (!data) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <h3 className="mb-3">{data.store} — Owner Dashboard</h3>
      <h5>Average Rating: {data.averageRating}</h5>

      <table className="table table-bordered mt-3">
        <thead>
          <tr><th>User</th><th>Email</th><th>Rating</th></tr>
        </thead>
        <tbody>
          {data.raters.map((r, i) => (
            <tr key={i}>
              <td>{r.user.name}</td>
              <td>{r.user.email}</td>
              <td>{r.rating}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
