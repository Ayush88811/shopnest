import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api, money } from '../api.js';
import { useCart } from '../context/CartContext.jsx';
export default function ProductDetails() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [error, setError] = useState('');
  const [qty, setQty] = useState(1);
  const { add } = useCart();
  const nav = useNavigate();
  useEffect(() => { api('/products/' + id).then(setP).catch((e) => setError(e.message)); }, [id]);
  if (error) return <div className="center">{error} · <Link to="/">Back to shop</Link></div>;
  if (!p) return <div className="center">Loading…</div>;
  return (
    <div className="details">
      <img src={p.image} alt={p.name} />
      <div>
        <span className="tag">{p.category}</span>
        <h1>{p.name}</h1>
        <p className="price">{money(p.price)}</p>
        <p className="muted">{p.description}</p>
        <p className={p.stock > 0 ? 'ok' : 'bad'}>{p.stock > 0 ? `In stock (${p.stock} available)` : 'Out of stock'}</p>
        {p.stock > 0 && (
          <div className="row">
            <input type="number" min="1" max={p.stock} value={qty} onChange={(e) => setQty(Math.max(1, Math.min(p.stock, Number(e.target.value) || 1)))} className="qty" />
            <button className="btn" onClick={() => add(p, qty)}>Add to cart</button>
            <button className="btn btn-outline" onClick={() => { add(p, qty); nav('/cart'); }}>Buy now</button>
          </div>
        )}
      </div>
    </div>
  );
}
