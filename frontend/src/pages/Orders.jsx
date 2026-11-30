import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { api, money } from '../api.js';
export default function Orders() {
  const [orders, setOrders] = useState(null);
  const { state } = useLocation();
  useEffect(() => { api('/orders/mine').then(setOrders).catch(() => setOrders([])); }, []);
  if (!orders) return <div className="center">Loading…</div>;
  return (
    <div>
      <h1>My Orders</h1>
      {state?.placed && <div className="alert success">Order placed successfully! Pay on delivery.</div>}
      {orders.length === 0 && <div className="center">No orders yet.</div>}
      {orders.map((o) => (
        <div className="order" key={o._id}>
          <div className="order-head"><span>#{o._id.slice(-6).toUpperCase()} · {new Date(o.createdAt).toLocaleDateString('en-IN')}</span><span className={'status ' + o.status}>{o.status}</span></div>
          {o.items.map((i) => <div className="sum-row" key={i.product}><span>{i.name} × {i.qty}</span><span>{money(i.price * i.qty)}</span></div>)}
          <div className="sum-row total"><span>Total (COD)</span><span>{money(o.totalPrice)}</span></div>
        </div>
      ))}
    </div>
  );
}
