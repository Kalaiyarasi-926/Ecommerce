import { useEffect, useState } from 'react';
import API from '../api/api';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    API.get('/orders/my').then((res) => setOrders(res.data));
  }, []);

  return (
    <div>
      <h2>My Orders</h2>
      {orders.length === 0 ? <p>No orders yet.</p> : (
        <div className="list">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <p><strong>Order ID:</strong> {order._id}</p>
              <p><strong>Status:</strong> {order.status}</p>
              <p><strong>Total:</strong> ₹{order.totalAmount}</p>
              <p><strong>Address:</strong> {order.shippingAddress}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
