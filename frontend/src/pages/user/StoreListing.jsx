import { useEffect, useState } from 'react';
import api from '../../api/axios';

export default function StoreListing() {
  const [stores, setStores] = useState([]);
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');

  const fetchStores = async () => {
    try {
      const res = await api.get('/user/stores', { params: { name, address } });
      setStores(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load stores');
    }
  };

  // useEffect(() => { fetchStores(); }, []);

  useEffect(() => {
  const timer = setTimeout(() => {
    fetchStores();
  }, 500);

  return () => clearTimeout(timer);
}, [name, address]);


  const handleSearch = (e) => {
    e.preventDefault();
    fetchStores();
  };

  const submitRating = async (storeId, rating) => {
    try {
      await api.post('/user/ratings', { storeId, rating });
      fetchStores(); // refresh to show the updated average + my rating
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit rating');
    }
  };

  return (
    <div className="container">
      <h3 className="mb-3">Browse Stores</h3>
      {error && <div className="alert alert-danger">{error}</div>}

      <form className="row g-2 mb-4" onSubmit={handleSearch}>
        <div className="col-auto">
          <input className="form-control" placeholder="Search by name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="col-auto">
          <input className="form-control" placeholder="Search by address" value={address} onChange={(e) => setAddress(e.target.value)} />
        </div>
        <div className="col-auto">
          <button className="btn btn-primary">Search</button>
        </div>
      </form>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Store Name</th>
            <th>Address</th>
            <th>Overall Rating</th>
            <th>Your Rating</th>
            <th>Submit / Modify Rating</th>
          </tr>
        </thead>
        <tbody>
          {stores.map((store) => (
            <tr key={store.id}>
              <td>{store.name}</td>
              <td>{store.address}</td>
              <td>{store.avgRating}</td>
              <td>{store.myRating ?? 'Not rated'}</td>
              <td>

                {/* <select
                  className="form-select form-select-sm"
                  defaultValue={store.myRating ?? ''}
                  onChange={(e) => e.target.value && submitRating(store.id, Number(e.target.value))}
                >
                  <option value="" disabled>Rate 1-5</option>
                  {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
                </select> */}

              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  style={{
                  cursor: "pointer",
                  fontSize: "24px",
                  color: star <= (store.myRating || 0) ? "gold" : "lightgray"
                  }}
                  onClick={() => submitRating(store.id, star)}
                  >
                  ★
                </span>
              ))}


              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
