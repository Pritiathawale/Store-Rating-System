import { useEffect, useState } from 'react';
import api from '../../api/axios';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/admin/dashboard').then((res) => setStats(res.data));
  }, []);

  return (
    <div className="container">
      <h3 className="mb-3">Admin Dashboard</h3>
      {stats && (
        <div className="row mb-4">
          <div className="col"><div className="card text-center p-3"><h5>Total Users</h5><p className="fs-3">{stats.totalUsers}</p></div></div>
          <div className="col"><div className="card text-center p-3"><h5>Total Stores</h5><p className="fs-3">{stats.totalStores}</p></div></div>
          <div className="col"><div className="card text-center p-3"><h5>Total Ratings</h5><p className="fs-3">{stats.totalRatings}</p></div></div>
        </div>
      )}
      <div className="d-flex gap-2">
        <a className="btn btn-outline-primary" href="/admin/users">View Users</a>
        <a className="btn btn-outline-primary" href="/admin/stores">View Stores</a>
        <a className="btn btn-primary" href="/admin/add-user">Add User</a>
        <a className="btn btn-primary" href="/admin/add-store">Add Store</a>
      </div>
    </div>
  );
}
