import { useState } from 'react';
import { createProduct } from '../../services/productApi';

const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Home', 'Sports', 'Toys', 'Food'];

export default function AddProduct() {
  const [form, setForm] = useState({
    name: '', description: '', price: '',
    stock: '', category: '', imageUrl: ''
  });
  const [status, setStatus] = useState(null); // 'success' | 'error' | 'loading'
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim())        e.name        = 'Product name is required';
    if (!form.description.trim()) e.description = 'Description is required';
    if (!form.price || form.price <= 0) e.price = 'Enter a valid price';
    if (!form.stock || form.stock < 0)  e.stock = 'Enter a valid stock quantity';
    if (!form.category)           e.category    = 'Please select a category';
    return e;
  };

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors(prev => ({ ...prev, [e.target.name]: '' })); // clear error on change
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setStatus('loading');
    try {
      await createProduct(form);
      setStatus('success');
      setForm({ name:'', description:'', price:'', stock:'', category:'', imageUrl:'' });
      setErrors({});
    } catch (err) {
      setStatus('error');
    }
  };

  const handleCancel = () => {
    setForm({ name:'', description:'', price:'', stock:'', category:'', imageUrl:'' });
    setErrors({});
    setStatus(null);
  };

  return (
    <>
      <style>{css}</style>
      <div className="ap-page">

        {/* Header */}
        <div className="ap-header">
          <div className="ap-header-left">
            <span className="ap-back" onClick={() => window.history.back()}>← Back</span>
            <div>
              <h1 className="ap-title">Add New Product</h1>
              <p className="ap-breadcrumb">Dashboard &rsaquo; Products &rsaquo; Add New</p>
            </div>
          </div>
        </div>

        <div className="ap-layout">

          {/* ── Main Form Card ── */}
          <div className="ap-card">

            <div className="ap-card-header">
              <div className="ap-card-icon">📦</div>
              <div>
                <h3 className="ap-card-title">Product Information</h3>
                <p className="ap-card-sub">Fill in all required fields to list your product</p>
              </div>
            </div>

            {/* Status Banners */}
            {status === 'success' && (
              <div className="ap-banner ap-banner--success">
                ✅ Product added successfully! It is now live in your inventory.
              </div>
            )}
            {status === 'error' && (
              <div className="ap-banner ap-banner--error">
                ❌ Something went wrong. Please check your connection and try again.
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>

              {/* Product Name */}
              <div className="ap-field">
                <label className="ap-label">
                  Product Name <span className="ap-required">*</span>
                </label>
                <input
                  className={`ap-input ${errors.name ? 'ap-input--error' : ''}`}
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g., Wireless Headphones"
                />
                {errors.name && <span className="ap-error-msg">{errors.name}</span>}
              </div>

              {/* Description */}
              <div className="ap-field">
                <label className="ap-label">
                  Description <span className="ap-required">*</span>
                </label>
                <textarea
                  className={`ap-textarea ${errors.description ? 'ap-input--error' : ''}`}
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe your product — features, materials, dimensions..."
                />
                {errors.description && <span className="ap-error-msg">{errors.description}</span>}
                <span className="ap-hint">{form.description.length} characters</span>
              </div>

              {/* Price + Stock */}
              <div className="ap-row">
                <div className="ap-field">
                  <label className="ap-label">
                    Price ($) <span className="ap-required">*</span>
                  </label>
                  <div className="ap-input-icon-wrap">
                    <span className="ap-input-icon">$</span>
                    <input
                      className={`ap-input ap-input--icon ${errors.price ? 'ap-input--error' : ''}`}
                      name="price"
                      type="number"
                      min="0"
                      step="0.01"
                      value={form.price}
                      onChange={handleChange}
                      placeholder="0.00"
                    />
                  </div>
                  {errors.price && <span className="ap-error-msg">{errors.price}</span>}
                </div>

                <div className="ap-field">
                  <label className="ap-label">
                    Stock Quantity <span className="ap-required">*</span>
                  </label>
                  <div className="ap-input-icon-wrap">
                    <span className="ap-input-icon">📦</span>
                    <input
                      className={`ap-input ap-input--icon ${errors.stock ? 'ap-input--error' : ''}`}
                      name="stock"
                      type="number"
                      min="0"
                      value={form.stock}
                      onChange={handleChange}
                      placeholder="0"
                    />
                  </div>
                  {errors.stock && <span className="ap-error-msg">{errors.stock}</span>}
                </div>
              </div>

              {/* Category */}
              <div className="ap-field">
                <label className="ap-label">
                  Category <span className="ap-required">*</span>
                </label>
                <select
                  className={`ap-select ${errors.category ? 'ap-input--error' : ''}`}
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                >
                  <option value="">Select a category</option>
                  {CATEGORIES.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {errors.category && <span className="ap-error-msg">{errors.category}</span>}
              </div>

              {/* Image URL */}
              <div className="ap-field">
                <label className="ap-label">Product Image URL <span className="ap-optional">(optional)</span></label>
                <input
                  className="ap-input"
                  name="imageUrl"
                  value={form.imageUrl}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                />
                {/* Live image preview */}
                {form.imageUrl && (
                  <div className="ap-img-preview">
                    <img
                      src={form.imageUrl}
                      alt="Preview"
                      onError={e => e.target.style.display = 'none'}
                    />
                    <span>Image Preview</span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="ap-actions">
                <button
                  type="submit"
                  className="ap-btn ap-btn--primary"
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? '⏳ Adding...' : '+ Add Product'}
                </button>
                <button
                  type="button"
                  className="ap-btn ap-btn--secondary"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </div>

            </form>
          </div>

          {/* ── Sidebar Tips ── */}
          <div className="ap-sidebar">
            <div className="ap-tip-card">
              <h4 className="ap-tip-title">💡 Tips for a great listing</h4>
              <ul className="ap-tip-list">
                <li>Use a clear, searchable product name</li>
                <li>Write at least 2–3 sentences in the description</li>
                <li>Set a competitive price based on market research</li>
                <li>Keep stock quantity up to date</li>
                <li>Add a high-quality image URL for better visibility</li>
              </ul>
            </div>

            <div className="ap-tip-card ap-tip-card--warn">
              <h4 className="ap-tip-title">⚠️ Required Fields</h4>
              <p className="ap-tip-body">
                Fields marked with <strong>*</strong> are required. Your product
                won't be submitted until all required fields are filled.
              </p>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

// ─────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  .ap-page {
    font-family: 'DM Sans', sans-serif;
    background: #f0f2f5;
    min-height: 100vh;
    padding: 2rem;
  }

  /* Header */
  .ap-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.5rem;
  }
  .ap-header-left {
    display: flex;
    align-items: center;
    gap: 1rem;
  }
  .ap-back {
    color: #555;
    cursor: pointer;
    font-size: 0.9rem;
    padding: 6px 12px;
    border-radius: 6px;
    background: #fff;
    border: 1px solid #ddd;
    transition: background 0.2s;
  }
  .ap-back:hover { background: #f0f0f0; }
  .ap-title {
    font-size: 1.6rem;
    font-weight: 700;
    color: #111;
  }
  .ap-breadcrumb {
    font-size: 0.8rem;
    color: #888;
    margin-top: 2px;
  }

  /* Layout: form + sidebar */
  .ap-layout {
    display: grid;
    grid-template-columns: 1fr 280px;
    gap: 1.5rem;
    align-items: start;
  }
  @media (max-width: 768px) {
    .ap-layout { grid-template-columns: 1fr; }
  }

  /* Main Card */
  .ap-card {
    background: #fff;
    border-radius: 14px;
    padding: 2rem;
    box-shadow: 0 2px 12px rgba(0,0,0,0.07);
  }
  .ap-card-header {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding-bottom: 1.25rem;
    border-bottom: 1px solid #f0f0f0;
    margin-bottom: 1.5rem;
  }
  .ap-card-icon {
    font-size: 2rem;
    background: #f4f6ff;
    border-radius: 10px;
    padding: 10px;
    line-height: 1;
  }
  .ap-card-title {
    font-size: 1.1rem;
    font-weight: 700;
    color: #111;
  }
  .ap-card-sub {
    font-size: 0.85rem;
    color: #888;
    margin-top: 2px;
  }

  /* Banners */
  .ap-banner {
    padding: 12px 16px;
    border-radius: 8px;
    font-size: 0.9rem;
    font-weight: 500;
    margin-bottom: 1.25rem;
  }
  .ap-banner--success { background: #e6f9f0; color: #1a7f4b; border: 1px solid #b2e8cc; }
  .ap-banner--error   { background: #fff0f0; color: #c0392b; border: 1px solid #f5c0c0; }

  /* Fields */
  .ap-field {
    display: flex;
    flex-direction: column;
    margin-bottom: 1.25rem;
    flex: 1;
  }
  .ap-label {
    font-size: 0.875rem;
    font-weight: 600;
    color: #333;
    margin-bottom: 6px;
  }
  .ap-required { color: #e74c3c; margin-left: 2px; }
  .ap-optional { color: #aaa; font-weight: 400; font-size: 0.8rem; }

  .ap-input, .ap-textarea, .ap-select {
    padding: 10px 13px;
    border: 1.5px solid #e0e0e0;
    border-radius: 8px;
    font-size: 0.93rem;
    font-family: 'DM Sans', sans-serif;
    background: #fafafa;
    color: #111;
    transition: border 0.2s, box-shadow 0.2s;
    outline: none;
    width: 100%;
  }
  .ap-input:focus, .ap-textarea:focus, .ap-select:focus {
    border-color: #4a6cf7;
    box-shadow: 0 0 0 3px rgba(74,108,247,0.12);
    background: #fff;
  }
  .ap-input--error {
    border-color: #e74c3c !important;
    background: #fff8f8;
  }
  .ap-textarea {
    min-height: 100px;
    resize: vertical;
  }
  .ap-select { cursor: pointer; }

  /* Icon inside input */
  .ap-input-icon-wrap {
    position: relative;
  }
  .ap-input-icon {
    position: absolute;
    left: 11px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 0.9rem;
    color: #888;
    pointer-events: none;
  }
  .ap-input--icon { padding-left: 30px; }

  .ap-error-msg {
    color: #e74c3c;
    font-size: 0.78rem;
    margin-top: 4px;
  }
  .ap-hint {
    color: #aaa;
    font-size: 0.76rem;
    margin-top: 4px;
    text-align: right;
  }

  /* Row */
  .ap-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }

  /* Image preview */
  .ap-img-preview {
    margin-top: 10px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
  }
  .ap-img-preview img {
    width: 120px;
    height: 90px;
    object-fit: cover;
    border-radius: 8px;
    border: 1px solid #ddd;
  }
  .ap-img-preview span {
    font-size: 0.75rem;
    color: #888;
  }

  /* Buttons */
  .ap-actions {
    display: flex;
    gap: 12px;
    margin-top: 1.75rem;
    padding-top: 1.25rem;
    border-top: 1px solid #f0f0f0;
  }
  .ap-btn {
    padding: 11px 28px;
    border-radius: 8px;
    font-size: 0.95rem;
    font-weight: 600;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    border: none;
    transition: all 0.2s;
  }
  .ap-btn--primary {
    background: #111;
    color: #fff;
  }
  .ap-btn--primary:hover:not(:disabled) {
    background: #333;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  }
  .ap-btn--primary:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  .ap-btn--secondary {
    background: #fff;
    color: #333;
    border: 1.5px solid #ddd;
  }
  .ap-btn--secondary:hover {
    background: #f5f5f5;
  }

  /* Sidebar */
  .ap-sidebar {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  .ap-tip-card {
    background: #fff;
    border-radius: 12px;
    padding: 1.25rem;
    box-shadow: 0 2px 8px rgba(0,0,0,0.06);
    border-left: 4px solid #4a6cf7;
  }
  .ap-tip-card--warn {
    border-left-color: #f39c12;
  }
  .ap-tip-title {
    font-size: 0.9rem;
    font-weight: 700;
    color: #222;
    margin-bottom: 0.75rem;
  }
  .ap-tip-list {
    padding-left: 1.1rem;
    color: #555;
    font-size: 0.83rem;
    line-height: 1.8;
  }
  .ap-tip-body {
    font-size: 0.83rem;
    color: #555;
    line-height: 1.6;
  }
`;
