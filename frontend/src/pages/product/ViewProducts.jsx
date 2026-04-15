import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ViewProducts() {
  const [products, setProducts]     = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);
  const [search, setSearch]         = useState('');
  const [filterCat, setFilterCat]   = useState('All');
  const [deletingId, setDeletingId] = useState(null);
  const [confirmId, setConfirmId]   = useState(null); // id awaiting delete confirm
  const navigate = useNavigate();

  // ── Fetch all products ──────────────────────────
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      // Mock data for demonstration
      const mockProducts = [
        {
          _id: '1',
          name: 'Wireless Headphones',
          description: 'High-quality wireless headphones with noise cancellation',
          category: 'Electronics',
          stock: 25,
          imageUrl: 'https://via.placeholder.com/150'
        },
        {
          _id: '2',
          name: 'Coffee Maker',
          description: 'Automatic drip coffee maker with programmable timer',
          category: 'Appliances',
          stock: 8,
          imageUrl: 'https://via.placeholder.com/150'
        },
        {
          _id: '3',
          name: 'Running Shoes',
          description: 'Comfortable running shoes with advanced cushioning',
          category: 'Sports',
          stock: 0,
          imageUrl: 'https://via.placeholder.com/150'
        },
        {
          _id: '4',
          name: 'Laptop Stand',
          description: 'Adjustable aluminum laptop stand for better ergonomics',
          category: 'Electronics',
          stock: 15,
          imageUrl: 'https://via.placeholder.com/150'
        },
        {
          _id: '5',
          name: 'Yoga Mat',
          description: 'Non-slip yoga mat with carrying strap',
          category: 'Sports',
          stock: 3,
          imageUrl: 'https://via.placeholder.com/150'
        }
      ];

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      setProducts(mockProducts);
    } catch (err) {
      setError('Failed to load products.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  // ── Delete ──────────────────────────────────────
  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      // Simulate API delay for delete
      await new Promise(resolve => setTimeout(resolve, 500));
      setProducts(prev => prev.filter(p => p._id !== id));
    } catch {
      alert('Delete failed. Try again.');
    } finally {
      setDeletingId(null);
      setConfirmId(null);
    }
  };

  // ── Filtering ───────────────────────────────────
  const categories = ['All', ...new Set(products.map(p => p.category))];
  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                        p.description.toLowerCase().includes(search.toLowerCase());
    const matchCat    = filterCat === 'All' || p.category === filterCat;
    return matchSearch && matchCat;
  });

  // ── Stock badge ─────────────────────────────────
  const stockBadge = (qty) => {
    if (qty === 0)   return { label: 'Out of Stock', cls: 'badge--red' };
    if (qty <= 10)   return { label: 'Low Stock',    cls: 'badge--yellow' };
    return               { label: 'In Stock',        cls: 'badge--green' };
  };

  return (
    <>
      <style>{css}</style>
      <div className="vp-page">

        {/* ── Top Bar ── */}
        <div className="vp-topbar">
          <div>
            <p className="vp-breadcrumb">Dashboard › Products</p>
            <h1 className="vp-title">My Products</h1>
            <p className="vp-sub">{products.length} total products in your inventory</p>
          </div>
          <button className="vp-btn-add" onClick={() => navigate('/add-product')}>
            + Add Product
          </button>
        </div>

        {/* ── Filters ── */}
        <div className="vp-filters">
          <div className="vp-search-wrap">
            <span className="vp-search-icon">🔍</span>
            <input
              className="vp-search"
              placeholder="Search by name or description..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <span className="vp-search-clear" onClick={() => setSearch('')}>✕</span>
            )}
          </div>

          <div className="vp-cat-pills">
            {categories.map(cat => (
              <button
                key={cat}
                className={`vp-pill ${filterCat === cat ? 'vp-pill--active' : ''}`}
                onClick={() => setFilterCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ── States ── */}
        {loading && (
          <div className="vp-center">
            <div className="vp-spinner" />
            <p>Loading products...</p>
          </div>
        )}

        {error && (
          <div className="vp-error-box">
            ⚠️ {error}
            <button className="vp-retry" onClick={fetchProducts}>Retry</button>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="vp-empty">
            <div className="vp-empty-icon">📦</div>
            <h3>No products found</h3>
            <p>{search || filterCat !== 'All' ? 'Try adjusting your search or filter.' : 'Add your first product to get started.'}</p>
            {!search && filterCat === 'All' && (
              <button className="vp-btn-add" onClick={() => navigate('/add-product')}>
                + Add First Product
              </button>
            )}
          </div>
        )}

        {/* ── Product List ── */}
        {!loading && !error && filtered.length > 0 && (
          <div className="vp-list">
            {filtered.map((p, i) => {
              const stock = stockBadge(p.stock);
              return (
                <div
                  className="vp-card"
                  key={p._id}
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  {/* Image */}
                  <div className="vp-img-wrap">
                    {p.imageUrl
                      ? <img src={p.imageUrl} alt={p.name} className="vp-img"
                          onError={e => { e.target.style.display='none'; e.target.nextSibling.style.display='flex'; }} />
                      : null}
                    <div className="vp-img-fallback" style={{ display: p.imageUrl ? 'none' : 'flex' }}>
                      🛍️
                    </div>
                  </div>

                  {/* Info */}
                  <div className="vp-info">
                    <div className="vp-info-top">
                      <div>
                        <div className="vp-name-row">
                          <h3 className="vp-name">{p.name}</h3>
                          <span className="vp-category-tag">{p.category}</span>
                        </div>
                        <p className="vp-desc">{p.description}</p>
                      </div>
                    </div>

                    <div className="vp-meta">
                      <div className="vp-meta-item">
                        <span className="vp-meta-label">Price</span>
                        <span className="vp-meta-val vp-price">${parseFloat(p.price).toFixed(2)}</span>
                      </div>
                      <div className="vp-meta-item">
                        <span className="vp-meta-label">Stock</span>
                        <span className="vp-meta-val">{p.stock} units</span>
                      </div>
                      <div className="vp-meta-item">
                        <span className="vp-meta-label">Status</span>
                        <span className={`vp-stock-badge ${stock.cls}`}>{stock.label}</span>
                      </div>
                      <div className="vp-meta-item">
                        <span className="vp-meta-label">Added</span>
                        <span className="vp-meta-val">
                          {new Date(p.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="vp-actions">
                    <button
                      className="vp-btn-edit"
                      onClick={() => navigate(`/edit-product/${p._id}`)}
                    >
                      ✏️ Edit
                    </button>

                    {confirmId === p._id ? (
                      <div className="vp-confirm">
                        <span className="vp-confirm-text">Sure?</span>
                        <button
                          className="vp-btn-confirm-yes"
                          onClick={() => handleDelete(p._id)}
                          disabled={deletingId === p._id}
                        >
                          {deletingId === p._id ? '...' : 'Yes'}
                        </button>
                        <button
                          className="vp-btn-confirm-no"
                          onClick={() => setConfirmId(null)}
                        >
                          No
                        </button>
                      </div>
                    ) : (
                      <button
                        className="vp-btn-delete"
                        onClick={() => setConfirmId(p._id)}
                      >
                        🗑️ Delete
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ── Footer count ── */}
        {!loading && filtered.length > 0 && (
          <p className="vp-footer-count">
            Showing {filtered.length} of {products.length} products
          </p>
        )}
      </div>
    </>
  );
}

// ─────────────────────────────────────────────
// CSS
// ─────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  .vp-page {
    font-family: 'DM Sans', sans-serif;
    background: #f0f2f5;
    min-height: 100vh;
    padding: 2rem;
  }

  /* Top bar */
  .vp-topbar {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-bottom: 1.5rem;
  }
  .vp-breadcrumb { font-size: 0.78rem; color: #999; margin-bottom: 4px; }
  .vp-title      { font-size: 1.7rem; font-weight: 700; color: #111; }
  .vp-sub        { font-size: 0.85rem; color: #888; margin-top: 4px; }

  /* Add button */
  .vp-btn-add {
    background: #111;
    color: #fff;
    border: none;
    padding: 11px 22px;
    border-radius: 8px;
    font-size: 0.93rem;
    font-weight: 600;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: all 0.2s;
    white-space: nowrap;
  }
  .vp-btn-add:hover {
    background: #333;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  }

  /* Filters */
  .vp-filters {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    align-items: center;
    margin-bottom: 1.5rem;
  }
  .vp-search-wrap {
    position: relative;
    flex: 1;
    min-width: 220px;
  }
  .vp-search-icon {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 0.9rem;
    pointer-events: none;
  }
  .vp-search-clear {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    cursor: pointer;
    color: #aaa;
    font-size: 0.8rem;
  }
  .vp-search {
    width: 100%;
    padding: 10px 36px;
    border: 1.5px solid #e0e0e0;
    border-radius: 8px;
    font-size: 0.9rem;
    font-family: 'DM Sans', sans-serif;
    background: #fff;
    outline: none;
    transition: border 0.2s;
  }
  .vp-search:focus { border-color: #4a6cf7; }

  .vp-cat-pills { display: flex; gap: 8px; flex-wrap: wrap; }
  .vp-pill {
    padding: 7px 16px;
    border-radius: 20px;
    border: 1.5px solid #ddd;
    background: #fff;
    font-size: 0.83rem;
    font-family: 'DM Sans', sans-serif;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    color: #555;
  }
  .vp-pill:hover { border-color: #aaa; color: #111; }
  .vp-pill--active {
    background: #111;
    color: #fff;
    border-color: #111;
  }

  /* States */
  .vp-center {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    padding: 4rem;
    color: #888;
  }
  .vp-spinner {
    width: 36px; height: 36px;
    border: 3px solid #e0e0e0;
    border-top-color: #111;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  .vp-error-box {
    background: #fff0f0;
    border: 1px solid #f5c0c0;
    color: #c0392b;
    padding: 1rem 1.5rem;
    border-radius: 10px;
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1rem;
  }
  .vp-retry {
    margin-left: auto;
    padding: 6px 14px;
    border-radius: 6px;
    border: 1px solid #c0392b;
    background: #fff;
    color: #c0392b;
    cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    font-weight: 600;
  }

  .vp-empty {
    text-align: center;
    padding: 5rem 2rem;
    color: #888;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
  }
  .vp-empty-icon { font-size: 3rem; }
  .vp-empty h3   { font-size: 1.1rem; color: #333; }
  .vp-empty p    { font-size: 0.88rem; }

  /* Product List */
  .vp-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .vp-card {
    background: #fff;
    border-radius: 12px;
    padding: 1.25rem 1.5rem;
    display: flex;
    align-items: center;
    gap: 1.25rem;
    box-shadow: 0 1px 6px rgba(0,0,0,0.06);
    border: 1.5px solid #f0f0f0;
    transition: box-shadow 0.2s, transform 0.2s;
    animation: fadeUp 0.35s ease both;
  }
  .vp-card:hover {
    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    transform: translateY(-2px);
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* Image */
  .vp-img-wrap {
    width: 80px;
    height: 80px;
    border-radius: 10px;
    overflow: hidden;
    flex-shrink: 0;
    background: #f4f4f4;
    border: 1px solid #eee;
  }
  .vp-img {
    width: 100%; height: 100%;
    object-fit: cover;
  }
  .vp-img-fallback {
    width: 100%; height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.8rem;
    color: #ccc;
  }

  /* Info */
  .vp-info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }
  .vp-name-row {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex-wrap: wrap;
  }
  .vp-name {
    font-size: 1rem;
    font-weight: 700;
    color: #111;
  }
  .vp-category-tag {
    background: #111;
    color: #fff;
    font-size: 0.72rem;
    font-weight: 600;
    padding: 3px 10px;
    border-radius: 20px;
    letter-spacing: 0.03em;
  }
  .vp-desc {
    font-size: 0.83rem;
    color: #777;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 500px;
    margin-top: 2px;
  }

  /* Meta row */
  .vp-meta {
    display: flex;
    gap: 2rem;
    flex-wrap: wrap;
  }
  .vp-meta-item {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .vp-meta-label {
    font-size: 0.72rem;
    color: #aaa;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .vp-meta-val {
    font-size: 0.88rem;
    font-weight: 600;
    color: #333;
  }
  .vp-price { color: #111; font-size: 1rem; }

  /* Stock badges */
  .vp-stock-badge {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 600;
    padding: 3px 10px;
    border-radius: 20px;
    margin-top: 2px;
  }
  .badge--green  { background: #e6f9f0; color: #1a7f4b; }
  .badge--yellow { background: #fff8e1; color: #b8860b; }
  .badge--red    { background: #fff0f0; color: #c0392b; }

  /* Actions */
  .vp-actions {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex-shrink: 0;
  }
  .vp-btn-edit, .vp-btn-delete {
    padding: 8px 18px;
    border-radius: 7px;
    font-size: 0.83rem;
    font-weight: 600;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    border: 1.5px solid;
    transition: all 0.18s;
    white-space: nowrap;
  }
  .vp-btn-edit {
    background: #fff;
    color: #333;
    border-color: #ddd;
  }
  .vp-btn-edit:hover {
    background: #f5f5f5;
    border-color: #bbb;
  }
  .vp-btn-delete {
    background: #fff;
    color: #c0392b;
    border-color: #f5c0c0;
  }
  .vp-btn-delete:hover {
    background: #fff0f0;
    border-color: #e74c3c;
  }

  /* Inline delete confirm */
  .vp-confirm {
    display: flex;
    align-items: center;
    gap: 6px;
    animation: fadeUp 0.2s ease;
  }
  .vp-confirm-text { font-size: 0.8rem; color: #c0392b; font-weight: 600; }
  .vp-btn-confirm-yes, .vp-btn-confirm-no {
    padding: 5px 12px;
    border-radius: 6px;
    font-size: 0.8rem;
    font-weight: 700;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    border: none;
  }
  .vp-btn-confirm-yes { background: #e74c3c; color: #fff; }
  .vp-btn-confirm-yes:hover { background: #c0392b; }
  .vp-btn-confirm-no  { background: #eee; color: #333; }
  .vp-btn-confirm-no:hover { background: #ddd; }

  /* Footer */
  .vp-footer-count {
    text-align: center;
    font-size: 0.82rem;
    color: #aaa;
    margin-top: 1.5rem;
    padding-bottom: 1rem;
  }

  @media (max-width: 640px) {
    .vp-card { flex-wrap: wrap; }
    .vp-actions { flex-direction: row; width: 100%; }
    .vp-desc { max-width: 100%; }
  }
`;
