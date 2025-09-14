// client/src/pages/OwnerDashboard.jsx
import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function OwnerDashboard() {
  const [stores, setStores] = useState([]);
  const [err, setErr] = useState('');

  const fetchOwnerStores = async () => {
    try {
      const res = await api.get('/stores/owner/me');
      const data = Array.isArray(res.data) ? res.data : res.data.stores;
      setStores(data || []);
    } catch (e) {
      console.error(e);
      setErr('Failed to load owner stores');
    }
  };

  useEffect(() => { fetchOwnerStores(); }, []);

  return (
    <div>
      <h2>Your Stores & Reviews</h2>
      {err && <div style={{ color:'red' }}>{err}</div>}
      {stores.map((store) => {
        const ratings = store.Ratings || store.ratings || [];
        const avg = ratings.length 
          ? (ratings.reduce((a, b) => a + (b.rating || 0), 0) / ratings.length).toFixed(2)
          : '—';

        return (
          <div key={store.id} style={{border:'1px solid #ddd', padding:12, marginBottom:12}}>
            <h3>{store.name}</h3>
            <div>Avg rating: {avg}</div>
            <h4>Reviews:</h4>
            {ratings.length > 0 ? ratings.map((r) => (
              <div key={r.id} style={{ padding:6, borderTop:'1px solid #eee' }}>
                <b>{r.User?.name || 'User'}</b> — {r.rating} ⭐
                <div>{r.comment}</div>
              </div>
            )) : <div>No reviews yet</div>}
          </div>
        );
      })}
    </div>
  );
}
