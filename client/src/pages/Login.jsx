import { useState } from 'react';
import { API_BASE_URL } from '../config.js';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });

    const data = await response.json();
    setMessage(data.message || 'Request finished');

    if (data.token) {
      localStorage.setItem('skillswap_token', data.token);
    }
  }

  return (
    <section className="card form-card">
      <h2>Login</h2>
      <form className="form-grid" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          required
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button type="submit" className="btn-primary">Sign In</button>
      </form>
      {message && <p className="status-msg">{message}</p>}
    </section>
  );
}
