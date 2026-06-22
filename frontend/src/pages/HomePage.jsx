import { useEffect, useState } from 'react';
import API from '../api/api';
import { useCart } from '../context/CartContext';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    API.get('/products')
      .then((res) => setProducts(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading products...</p>;

  return (
    <div>
      <h2>Product Catalog</h2>
      <div className="grid">
        {products.map((product) => (
          <div key={product._id} className="card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p><strong>₹{product.price}</strong></p>
            <p>Stock: {product.stock}</p>
            <button onClick={() => addToCart(product)} disabled={product.stock === 0}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
