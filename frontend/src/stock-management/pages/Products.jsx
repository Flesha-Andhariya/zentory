
import { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { RiAddLine, RiEditLine, RiDeleteBinLine, RiSearchLine } from 'react-icons/ri';
import './style.css';

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem('token');

  // Get Logged In User
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isAdmin = user.role === 'admin';

  const [form, setForm] = useState({
    product_name: '',
    category: '',
    quantity: '0',
    price: '',
    description: ''
  });

  // Format Price
  const formatCurrency = (price) => {
    return '₹' + Number(price).toLocaleString('en-IN');
  };

  // Get Products
  const loadProducts = async () => {
    try {
      setLoading(true);

      const response = await fetch('http://localhost:3000/api/products', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      setProducts(result.data || []);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // Search Products
  const filteredProducts = products.filter((product) =>
    (product.product_name || '').toLowerCase().includes(search.toLowerCase())
  );

  // Open Add Form
  const handleAdd = () => {
    setEditProduct(null);

    setForm({
      product_name: '',
      category: '',
      quantity: '0',
      price: '',
      description: ''
    });

    setError('');
    setModalOpen(true);
  };

  // Open Edit Form
  const handleEdit = (product) => {
    setEditProduct(product);

    setForm({
      product_name: product.product_name,
      category: product.category || '',
      quantity: String(product.quantity),
      price: String(product.price),
      description: product.description || ''
    });

    setError('');
    setModalOpen(true);
  };

  // Add and Update Product
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const data = {
      product_name: form.product_name,
      category: form.category,
      quantity: Number(form.quantity),
      price: Number(form.price),
      description: form.description
    };

    let url = 'http://localhost:3000/api/products';
    let method = 'POST';

    if (editProduct) {
      url = `http://localhost:3000/api/products/${editProduct.id}`;
      method = 'PUT';
    }

    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      setModalOpen(false);
      loadProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete Product
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        const response = await fetch(`http://localhost:3000/api/products/${id}`, {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message);
        }

        loadProducts();
      } catch (err) {
        setError(err.message);
      }
    }
  };

  return (
    <DashboardLayout title="Products" subtitle="Manage your inventory products">
      <div className="products-page">

        <div className="products-heading">
          <div>
            <h2>All Products</h2>
            <p>Total Products: {products.length}</p>
          </div>

          {isAdmin && (
            <button className="btn btn-primary" onClick={handleAdd}>
              <RiAddLine /> Add Product
            </button>
          )}
        </div>

        {error && <p className="alert alert-error">{error}</p>}

        <div className="products-search">
          <RiSearchLine />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="dashboard-box table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total Value</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>{product.product_name}</td>
                  <td>{product.category || '-'}</td>
                  <td>{product.quantity}</td>
                  <td>{formatCurrency(product.price)}</td>
                  <td>
                    {formatCurrency(
                      Number(product.quantity) * Number(product.price)
                    )}
                  </td>
                  <td>
                    <span className={`badge ${
                      Number(product.quantity) === 0
                        ? 'badge-out'
                        : Number(product.quantity) <= 5
                        ? 'badge-warn'
                        : 'badge-in'
                    }`}>
                      {Number(product.quantity) === 0
                        ? 'Out of Stock'
                        : Number(product.quantity) <= 5
                        ? 'Low Stock'
                        : 'In Stock'}
                    </span>
                  </td>

                  <td>
                    {isAdmin && (
                      <div className="table-actions">
                        <button
                          className="icon-btn icon-btn-edit"
                          onClick={() => handleEdit(product)}
                        >
                          <RiEditLine />
                        </button>

                        <button
                          className="icon-btn icon-btn-danger"
                          onClick={() => handleDelete(product.id)}
                        >
                          <RiDeleteBinLine />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}

              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="7" className="no-data">
                    {loading ? 'Loading products...' : 'No products found.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {modalOpen && (
          <div className="modal-overlay">
            <div className="modal-card">

              <div className="modal-header">
                <h3>{editProduct ? 'Edit Product' : 'Add Product'}</h3>

                <button
                  className="modal-close"
                  onClick={() => setModalOpen(false)}
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit} className="modal-form">

                <label>Product Name</label>
                <input
                  type="text"
                  value={form.product_name}
                  onChange={(e) => setForm({...form, product_name: e.target.value})}
                  required
                />

                <label>Category</label>
                <input
                  type="text"
                  value={form.category}
                  onChange={(e) => setForm({...form, category: e.target.value})}
                />

                <label>Quantity</label>
                <input
                  type="number"
                  min="0"
                  value={form.quantity}
                  onChange={(e) => setForm({...form, quantity: e.target.value})}
                  required
                />

                <label>Price</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={(e) => setForm({...form, price: e.target.value})}
                  required
                />

                <label>Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({...form, description: e.target.value})}
                />

                <div className="modal-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setModalOpen(false)}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="btn btn-primary">
                    {editProduct ? 'Update Product' : 'Add Product'}
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

      </div>
    </DashboardLayout>
  );
}

export default Products;
