import { useEffect, useState } from 'react';
import API from '../api/api';

const initialForm = {
  name: '',
  description: '',
  price: '',
  stock: '',
  category: '',
  image: ''
};

export default function AdminPage() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState('');

  const loadData = async () => {
    const [p, o] = await Promise.all([API.get('/products'), API.get('/orders')]);
    setProducts(p.data);
    setOrders(o.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const addProduct = async (e) => {
    e.preventDefault();
    try {
      await API.post('/products', { ...form, price: Number(form.price), stock: Number(form.stock) });
      setForm(initialForm);
      setMessage('Product added');
      loadData();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to add product');
    }
  };

  const updateStatus = async (orderId, status) => {
    await API.put(`/orders/${orderId}/status`, { status });
    loadData();
  };

  return (
    <div className="admin-grid">
      <div>
        <h2>Admin Product Management</h2>
        {message && <p className="success">{message}</p>}
        <form className="form" onSubmit={addProduct}>
          <input placeholder="Product name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          <input placeholder="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
          <input placeholder="Stock" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} required />
          <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          <input placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
          <button type="submit">Add Product</button>
        </form>

        <h3>Current Products</h3>
        <div className="list">
          {products.map((product) => (
            <div key={product._id} className="list-item">
              <span>{product.name} - ₹{product.price} - Stock {product.stock}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2>Order Tracking</h2>
        <div className="list">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <p><strong>{order.user?.name}</strong> ({order.user?.email})</p>
              <p>Total: ₹{order.totalAmount}</p>
              <p>Status: {order.status}</p>
              <select value={order.status} onChange={(e) => updateStatus(order._id, e.target.value)}>
                <option>Pending</option>
                <option>Processing</option>
                <option>Shipped</option>
                <option>Delivered</option>
              </select>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
