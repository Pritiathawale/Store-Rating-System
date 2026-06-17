import { useEffect, useState } from 'react';
import api from '../../api/axios';

export default function StoreList() {
  const [stores, setStores] = useState([]);
  const [filters, setFilters] = useState({ name: '', email: '', address: '' });
  const [sort, setSort] = useState({ sortBy: 'name', order: 'ASC' });

  const fetchStores = async () => {
    const res = await api.get('/admin/stores', { params: { ...filters, ...sort } });
    setStores(res.data);
  };

  useEffect(() => { fetchStores(); }, [sort]);

  const toggleSort = (field) => {
    setSort((prev) => ({
      sortBy: field,
      order: prev.sortBy === field && prev.order === 'ASC' ? 'DESC' : 'ASC',
    }));
  };

  return (
    <div className="container">
      <h3 className="mb-3">Stores</h3>
      <form className="row g-2 mb-3" onSubmit={(e) => { e.preventDefault(); fetchStores(); }}>
        <div className="col-auto"><input className="form-control" placeholder="Name" value={filters.name} onChange={(e) => setFilters({ ...filters, name: e.target.value })} /></div>
        <div className="col-auto"><input className="form-control" placeholder="Email" value={filters.email} onChange={(e) => setFilters({ ...filters, email: e.target.value })} /></div>
        <div className="col-auto"><input className="form-control" placeholder="Address" value={filters.address} onChange={(e) => setFilters({ ...filters, address: e.target.value })} /></div>
        <div className="col-auto"><button className="btn btn-primary">Filter</button></div>
      </form>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th style={{ cursor: 'pointer' }} onClick={() => toggleSort('name')}>Name</th>
            <th style={{ cursor: 'pointer' }} onClick={() => toggleSort('email')}>Email</th>
            <th>Address</th>
            <th>Rating</th>
          </tr>
        </thead>
        <tbody>
          {stores.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.address}</td>
              <td>{s.avgRating}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
