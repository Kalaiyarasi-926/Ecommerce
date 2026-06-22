import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/api';
import { useCart } from '../context/CartContext';

export default function CheckoutPage() {
  const [shippingAddress, setShippingAddress] = useState('');
  const [message, setMessage] = useState('');
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();

  const placeOrder = async (e) => {
    e.preventDefault();
    try {
      await API.post('/orders', { items: cartItems, shippingAddress });
      clearCart();
      setMessage('Order placed successfully');
      setTimeout(() => navigate('/orders'), 1000);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Checkout failed');
    }
  };

  return (
    <form className="form" onSubmit={placeOrder}>
      <h2>Checkout</h2>
      {message && <p className={message.includes('successfully') ? 'success' : 'error'}>{message}</p>}
      <textarea
        placeholder="Enter shipping address"
        rows="4"
        value={shippingAddress}
        onChange={(e) => setShippingAddress(e.target.value)}
        required
      />
      <button type="submit" disabled={cartItems.length === 0}>Place Order</button>
    </form>
  );
}
