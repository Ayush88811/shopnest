import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, money } from '../api.js';
import { useCart } from '../context/CartContext.jsx';
export default function Checkout() {
  const { items, total, clear } = useCart();
  const nav = useNavigate();
  const [f, setF] = useState({ fullName: '', phone: '', address: '', city: '', pincode: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  if (!items.length) return <div className="center">Your cart is empty.</div>;
  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setError('');
    try {
      await api('/orders', { method: 'POST', body: { items: items.map((i) => ({ product: i.product, qty: i.qty })), shippingAddress: f } });
      clear(); nav('/orders', { state: { placed: true } });
    } catch (err) { setError(err.message); } finally { setBusy(false); }
  };
  return (
    <div className="checkout">
      <form className="form" onSubmit={submit}>
        <h1>Shipping details</h1>
        {error && <div className="alert">{error}</div>}
        <input required placeholder="Full name" value={f.fullName} onChange={set('fullName')} />
        <input required placeholder="Phone" value={f.phone} onChange={set('phone')} />
        <input required placeholder="Address" value={f.address} onChange={set('address')} />
        <div className="row"><input required placeholder="City" value={f.city} onChange={set('city')} /><input required placeholder="Pincode" value={f.pincode} onChange={set('pincode')} /></div>
        <p className="muted">Payment method: Cash on Delivery</p>
        <button className="btn" disabled={busy}>{busy ? 'Placing order…' : `Place order · ${money(total)}`}</button>
      </form>
      <div className="summary-box">
        <h2>Order summary</h2>
        {items.map((i) => <div className="sum-row" key={i.product}><span>{i.name} × {i.qty}</span><span>{money(i.price * i.qty)}</span></div>)}
        <div className="sum-row total"><span>Total</span><span>{money(total)}</span></div>
      </div>
    </div>
  );
}
