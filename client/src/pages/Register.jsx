import { useState } from 'react';
import { API_BASE_URL } from '../config.js';

export default function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    primarySkill: 'Web Development'
  });
  const [message, setMessage] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });

    const data = await response.json();
    setMessage(data.message || 'Request finished');
  }

  return (
    <section className="card form-card">
      <h2>Create Account</h2>
      <form className="form-grid" onSubmit={handleSubmit}>
        <input type="text" placeholder="Full Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input type="email" placeholder="Email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input type="password" placeholder="Password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <select value={form.primarySkill} onChange={(e) => setForm({ ...form, primarySkill: e.target.value })}>
          <option>Web Development</option>
          <option>Graphic Design</option>
          <option>Digital Marketing</option>
          <option>Public Speaking</option>
        </select>
        <button type="submit" className="btn-primary">Register</button>
      </form>
      {message && <p className="status-msg">{message}</p>}
    </section>
  );
}
