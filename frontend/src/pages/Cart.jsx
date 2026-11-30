import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { money } from '../api.js';
export default function Cart() {
  const { items, setQty, remove, total } = useCart();
  const nav = useNavigate();
  if (!items.length) return <div className="center">Your cart is empty. <Link to="/">Start shopping</Link></div>;
  return (
    <div className="cart">
      <h1>Shopping Cart</h1>
      <div className="cart-list">
        {items.map((i) => (
          <div className="cart-item" key={i.product}>
            <img src={i.image} alt={i.name} />
            <div className="grow"><Link to={`/product/${i.product}`}>{i.name}</Link><div className="muted">{money(i.price)}</div></div>
            <input type="number" className="qty" min="1" max={i.stock} value={i.qty} onChange={(e) => setQty(i.product, Number(e.target.value) || 1)} />
            <strong className="line">{money(i.price * i.qty)}</strong>
            <button className="btn btn-sm btn-outline" onClick={() => remove(i.product)}>Remove</button>
          </div>
        ))}
      </div>
      <div className="summary"><span>Total</span><strong>{money(total)}</strong><button className="btn" onClick={() => nav('/checkout')}>Proceed to checkout</button></div>
    </div>
  );
}
