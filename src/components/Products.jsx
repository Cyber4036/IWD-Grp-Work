import { Link, useParams, useNavigate } from 'react-router';

const PRODUCTS = [
  { id: 'laptop', name: 'Pro Laptop 15"', price: '$1,299', description: 'High-performance laptop for developers.' },
  { id: 'headphones', name: 'Noise-Canceling Headphones', price: '$299', description: 'Over-ear wireless headphones with 30h battery.' },
  { id: 'keyboard', name: 'Mechanical Keyboard', price: '$149', description: 'Tactile switches with customizable RGB lighting.' },
];

export function ProductList() {
  return (
    <main className="page-wrap">
      <header className="page-header">
        <div>
          <span className="kicker">Question 17 · Dynamic URL Parameters</span>
          <h1>Product Catalog</h1>
          <p className="page-lead">
            Select a product to inspect its route parameter via <code>useParams()</code>.
          </p>
        </div>
        <Link to="/products/unknown-item" className="btn">
          Test Unknown ID →
        </Link>
      </header>

      <ul className="product-list">
        {PRODUCTS.map((product) => (
          <li key={product.id} className="product-row">
            <div>
              <h3>{product.name}</h3>
              <span className="product-price">{product.price}</span>
            </div>
            <Link to={`/products/${product.id}`} className="btn btn-primary">
              View Details
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

export function ProductDetail() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const product = PRODUCTS.find((item) => item.id === productId);

  if (!product) {
    return (
      <main className="page-wrap">
        <div className="product-detail">
          <span className="kicker">Question 17 · Invalid Parameter</span>
          <h2>Product &ldquo;{productId}&rdquo; not found</h2>
          <button type="button" onClick={() => navigate('/products')}>
            Return to Catalog
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="page-wrap">
      <div className="product-detail">
        <span className="kicker">ID: {productId}</span>
        <h1>{product.name}</h1>
        <p className="product-price" style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>
          {product.price}
        </p>
        <p>{product.description}</p>
        <div style={{ marginTop: '1.5rem' }}>
          <button type="button" onClick={() => navigate('/products')}>
            ← Back to Catalog
          </button>
        </div>
      </div>
    </main>
  );
}
