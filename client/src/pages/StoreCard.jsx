import React, { useState } from 'react';
import api from '../services/api';

function getAvg(store) {
  // Sequelize might return avgRating as string or in dataValues
  const raw = store.avgRating ?? store.dataValues?.avgRating ?? store.dataValues?.avgRating;
  if (raw == null) return '—';
  const n = parseFloat(raw);
  return isNaN(n) ? raw : n.toFixed(2);
}

export default function StoreCard({ store, onRated }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const storeId = store.id ?? store.dataValues?.id;

  async function submitRating(e) {
    e.preventDefault();
    setLoading(true);
    setMsg('');
    try {
      await api.post('/ratings', { storeId, rating, comment });
      setMsg('Rating submitted!');
      setComment('');
      if (onRated) onRated();
    } catch (err) {
      setMsg(err.response?.data?.message || 'Failed to submit');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: 12, border: '1px solid #ddd', borderRadius: 6 }}>
      <h3>{store.name ?? store.dataValues?.name}</h3>
      <div>Address: {store.address ?? store.dataValues?.address ?? '—'}</div>
      <div>Avg rating: {getAvg(store)}</div>

      <form onSubmit={submitRating} style={{ marginTop: 8 }}>
        <div>
          <label>Stars:</label>
          <select value={rating} onChange={e => setRating(Number(e.target.value))}>
            {[5,4,3,2,1].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
        <div style={{ marginTop: 6 }}>
          <textarea placeholder="Comment (optional)" value={comment} onChange={e => setComment(e.target.value)} rows={2} style={{ width: '100%' }} />
        </div>
        <button type="submit" disabled={loading} style={{ marginTop: 8 }}>{loading ? 'Saving...' : 'Submit Rating'}</button>
      </form>
      {msg && <div style={{ marginTop: 8 }}>{msg}</div>}
    </div>
  );
}
