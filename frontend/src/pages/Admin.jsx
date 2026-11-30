import { useEffect, useState } from 'react';
import { api, money } from '../api.js';
const empty = { name: '', description: '', price: '', image: '', category: '', stock: '' };
export default function Admin() {
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const loadP = () => api('/products').then(setProducts);
  const loadO = () => api('/orders').then(setOrders);
  useEffect(() => { loadP(); loadO(); }, []);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const save = async (e) => {
    e.preventDefault(); setError('');
    const body = { ...form, price: Number(form.price), stock: Number(form.stock) };
    try {
      await api(editing ? '/products/' + editing : '/products', { method: editing ? 'PUT' : 'POST', body });
      setForm(empty); setEditing(null); loadP();
    } catch (err) { setError(err.message); }
  };
  const edit = (p) => { setEditing(p._id); setForm({ name: p.name, description: p.description, price: p.price, image: p.image, category: p.category, stock: p.stock }); window.scrollTo(0, 0); };
  const del = async (id) => { if (confirm('Delete this product?')) { await api('/products/' + id, { method: 'DELETE' }); loadP(); } };
  const status = async (id, s) => { await api(`/orders/${id}/status`, { method: 'PUT', body: { status: s } }); loadO(); };
  return (
    <div>
      <h1>Admin Dashboard</h1>
      <div className="chips"><button className={'chip' + (tab === 'products' ? ' active' : '')} onClick={() => setTab('products')}>Products</button><button className={'chip' + (tab === 'orders' ? ' active' : '')} onClick={() => setTab('orders')}>Orders ({orders.length})</button></div>
      {tab === 'products' ? (
        <>
          <form className="form" onSubmit={save}>
            <h2>{editing ? 'Edit product' : 'Add product'}</h2>
            {error && <div className="alert">{error}</div>}
            <input required placeholder="Name" value={form.name} onChange={set('name')} />
            <input placeholder="Description" value={form.description} onChange={set('description')} />
            <div className="row"><input required type="number" min="0" placeholder="Price" value={form.price} onChange={set('price')} /><input required type="number" min="0" placeholder="Stock" value={form.stock} onChange={set('stock')} /></div>
            <input placeholder="Category" value={form.category} onChange={set('category')} />
            <input placeholder="Image URL" value={form.image} onChange={set('image')} />
            <div className="row"><button className="btn">{editing ? 'Update' : 'Add'}</button>{editing && <button type="button" className="btn btn-outline" onClick={() => { setEditing(null); setForm(empty); }}>Cancel</button>}</div>
          </form>
          <div className="table-wrap"><table><thead><tr><th></th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th></th></tr></thead><tbody>
            {products.map((p) => <tr key={p._id}><td><img className="thumb" src={p.image} alt="" /></td><td>{p.name}</td><td>{p.category}</td><td>{money(p.price)}</td><td>{p.stock}</td><td className="actions"><button className="btn btn-sm btn-outline" onClick={() => edit(p)}>Edit</button><button className="btn btn-sm btn-danger" onClick={() => del(p._id)}>Delete</button></td></tr>)}
          </tbody></table></div>
        </>
      ) : (
        <div className="table-wrap"><table><thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th></tr></thead><tbody>
          {orders.map((o) => <tr key={o._id}><td>#{o._id.slice(-6).toUpperCase()}</td><td>{o.user?.name}<div className="muted">{o.shippingAddress.city}, {o.shippingAddress.phone}</div></td><td>{o.items.map((i) => `${i.name}×${i.qty}`).join(', ')}</td><td>{money(o.totalPrice)}</td>
            <td><select value={o.status} onChange={(e) => status(o._id, e.target.value)}>{['Pending', 'Shipped', 'Delivered', 'Cancelled'].map((s) => <option key={s}>{s}</option>)}</select></td></tr>)}
        </tbody></table></div>
      )}
    </div>
  );
}
