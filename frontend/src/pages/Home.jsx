import { useEffect, useState } from 'react';
import { api } from '../api.js';
import ProductCard from '../components/ProductCard.jsx';
export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => { api('/products/categories').then(setCategories).catch(() => {}); }, []);
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => {
      const qs = new URLSearchParams({ search, category }).toString();
      api('/products?' + qs).then((d) => { setProducts(d); setError(''); }).catch((e) => setError(e.message)).finally(() => setLoading(false));
    }, 250);
    return () => clearTimeout(t);
  }, [search, category]);
  return (
    <>
      <section className="hero"><h1>Everything you love, delivered.</h1><p>Browse our curated collection and pay on delivery.</p></section>
      <div className="toolbar">
        <input placeholder="Search products…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <div className="chips">
          {['All', ...categories].map((c) => <button key={c} className={'chip' + (c === category ? ' active' : '')} onClick={() => setCategory(c)}>{c}</button>)}
        </div>
      </div>
      {error && <div className="alert">{error}. Is the backend running?</div>}
      {loading ? <div className="center">Loading products…</div> : products.length === 0 ? <div className="center">No products found.</div> :
        <div className="grid">{products.map((p) => <ProductCard key={p._id} p={p} />)}</div>}
    </>
  );
}
