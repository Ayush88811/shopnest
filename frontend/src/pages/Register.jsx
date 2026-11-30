import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    try { await register(f.name, f.email, f.password); nav('/'); } catch (err) { setError(err.message); }
  };
  return (
    <form className="form narrow" onSubmit={submit}>
      <h1>Create account</h1>
      {error && <div className="alert">{error}</div>}
      <input required placeholder="Full name" value={f.name} onChange={set('name')} />
      <input type="email" required placeholder="Email" value={f.email} onChange={set('email')} />
      <input type="password" required minLength={6} placeholder="Password (min 6 chars)" value={f.password} onChange={set('password')} />
      <button className="btn">Sign up</button>
      <p className="muted">Already registered? <Link to="/login">Login</Link></p>
    </form>
  );
}
