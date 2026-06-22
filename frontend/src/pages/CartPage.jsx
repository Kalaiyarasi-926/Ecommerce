import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function CartPage() {
  const { cartItems, updateQty, removeFromCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div>
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Cart is empty. <Link to="/">Go shopping</Link></p>
      ) : (
        <div className="list">
          {cartItems.map((item) => (
            <div key={item.product} className="list-item">
              <div>
                <h4>{item.name}</h4>
                <p>₹{item.price}</p>
              </div>
              <input
                type="number"
                min="1"
                value={item.qty}
                onChange={(e) => updateQty(item.product, Number(e.target.value))}
              />
              <button onClick={() => removeFromCart(item.product)}>Remove</button>
            </div>
          ))}
          <h3>Total: ₹{total}</h3>
          <button onClick={() => navigate(user ? '/checkout' : '/login')}>Proceed to Checkout</button>
        </div>
      )}
    </div>
  );
}
