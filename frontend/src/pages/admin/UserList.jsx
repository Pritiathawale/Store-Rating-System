import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({ name: '', email: '', address: '', role: '' });
  const [sort, setSort] = useState({ sortBy: 'name', order: 'ASC' });
  const navigate = useNavigate();

  const fetchUsers = async () => {
    const res = await api.get('/admin/users', { params: { ...filters, ...sort } });
    setUsers(res.data);
  };

  useEffect(() => { fetchUsers(); }, [sort]);

  const toggleSort = (field) => {
    setSort((prev) => ({
      sortBy: field,
      order: prev.sortBy === field && prev.order === 'ASC' ? 'DESC' : 'ASC',
    }));
  };

  return (
    <div className="container">
      <h3 className="mb-3">Users</h3>
      <form className="row g-2 mb-3" onSubmit={(e) => { e.preventDefault(); fetchUsers(); }}>
        <div className="col-auto"><input className="form-control" placeholder="Name" value={filters.name} onChange={(e) => setFilters({ ...filters, name: e.target.value })} /></div>
        <div className="col-auto"><input className="form-control" placeholder="Email" value={filters.email} onChange={(e) => setFilters({ ...filters, email: e.target.value })} /></div>
        <div className="col-auto"><input className="form-control" placeholder="Address" value={filters.address} onChange={(e) => setFilters({ ...filters, address: e.target.value })} /></div>
        <div className="col-auto">
          <select className="form-select" value={filters.role} onChange={(e) => setFilters({ ...filters, role: e.target.value })}>
            <option value="">All roles</option>
            <option value="admin">Admin</option>
            <option value="normal">Normal</option>
            <option value="store_owner">Store Owner</option>
          </select>
        </div>
        <div className="col-auto"><button className="btn btn-primary">Filter</button></div>
      </form>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th style={{ cursor: 'pointer' }} onClick={() => toggleSort('name')}>Name</th>
            <th style={{ cursor: 'pointer' }} onClick={() => toggleSort('email')}>Email</th>
            <th>Address</th>
            <th style={{ cursor: 'pointer' }} onClick={() => toggleSort('role')}>Role</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.address}</td>
              <td>{u.role}</td>
              <td><button className="btn btn-sm btn-outline-secondary" onClick={() => navigate(`/admin/users/${u.id}`)}>View</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
