import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Header() {
  const { user, setUser } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const logout = () => {
    setUser(null);
    navigate('/login');
  };

  return (
    <header className="header">
      <Link to="/" className="brand">ShopEasy</Link>
      <nav>
        <Link to="/cart">Cart ({cartItems.reduce((sum, item) => sum + item.qty, 0)})</Link>
        <Link to="/orders">My Orders</Link>
        {user?.role === 'admin' && <Link to="/admin">Admin</Link>}
        {user ? (
          <>
            <span className="user-pill">{user.name}</span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}
