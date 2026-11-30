import { Link } from 'react-router-dom';
import { money } from '../api.js';
import { useCart } from '../context/CartContext.jsx';
export default function ProductCard({ p }) {
  const { add } = useCart();
  return (
    <div className="card">
      <Link to={`/product/${p._id}`} className="card-img"><img src={p.image} alt={p.name} loading="lazy" /></Link>
      <div className="card-body">
        <span className="tag">{p.category}</span>
        <Link to={`/product/${p._id}`} className="card-title">{p.name}</Link>
        <div className="card-foot">
          <strong>{money(p.price)}</strong>
          <button className="btn btn-sm" disabled={p.stock < 1} onClick={() => add(p)}>{p.stock < 1 ? 'Sold out' : 'Add'}</button>
        </div>
      </div>
    </div>
  );
}
