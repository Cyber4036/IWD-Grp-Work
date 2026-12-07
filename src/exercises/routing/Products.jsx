import {
  Link,
  useParams,
  useNavigate,
} from 'react-router';

const PRODUCTS = [
  { id: 'laptop', name: 'Pro Laptop 15"', price: '$1,299', description: 'High-performance laptop for developers.' },
  { id: 'headphones', name: 'Noise-Canceling Headphones', price: '$299', description: 'Over-ear wireless headphones with 30h battery.' },
  { id: 'keyboard', name: 'Mechanical Keyboard', price: '$149', description: 'Tactile switches with customizable RGB lighting.' }
];


export function ProductList() {
  return (
    <div>
      <h1>Product Catalog</h1>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {PRODUCTS.map((product) => (
          <li
            key={product.id}
            style={{
              border: '1px solid #eee',
              borderRadius: '8px',
              padding: '16px',
              marginBottom: '12px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <div>
              <h3 style={{ margin: '0 0 4px 0' }}>{product.name}</h3>
              <span style={{ color: '#666' }}>{product.price}</span>
            </div>

            {/* Navigates to e.g. /routing/products/laptop */}
            <Link
              to={`/routing/products/${product.id}`}
              style={{
                padding: '8px 16px',
                backgroundColor: '#0066cc',
                color: '#fff',
                borderRadius: '4px',
                textDecoration: 'none'
              }}
            >
              View Details
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}


export function ProductDetail() {
  // Extract the dynamic ":productId" from the URL
  const { productId } = useParams();
  const navigate = useNavigate();

  const product = PRODUCTS.find((item) => item.id === productId);

  // Handle invalid IDs typed directly into the URL bar (e.g., /products/unknown)
  if (!product) {
    return (
      <div>
        <h2>Product "{productId}" not found</h2>
        <button onClick={() => navigate('/routing/products')}>Return to Catalog</button>
      </div>
    );
  } else {
    return (
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '24px' }}>

            <span style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase' }}>
                ID: {productId}
            </span>
            
            <h1 style={{ marginTop: '4px' }}>{product.name}</h1>
            <h2 style={{ color: '#2e7d32' }}>{product.price}</h2>
            <p style={{ lineHeight: '1.6', color: '#333' }}>{product.description}</p>
        </div>
    )
  }
}