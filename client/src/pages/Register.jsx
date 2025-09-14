import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
import "./auth.css";

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setErr('');
    try {
      const res = await api.post('/users/register', { name, email, password });
      // backend returns token and user
      const { token, id, role } = res.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify({ id, name, email, role }));
      navigate('/stores');
    } catch (error) {
      setErr(error.response?.data?.message || 'Registration failed');
    }
  }

  return (
    <form onSubmit={submit}>
      <h2>Register</h2>
      <label>Name</label>
      <input value={name} onChange={e => setName(e.target.value)} required />
      <label>Email</label>
      <input value={email} onChange={e => setEmail(e.target.value)} required />
      <label>Password</label>
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
      {err && <div style={{ color: 'red' }}>{err}</div>}
      <button type="submit">Register</button>
    </form>
  );
}
