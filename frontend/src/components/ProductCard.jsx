import { useCart } from '../context/CartContext'
import { useState } from 'react'

function ProductCard({ product }) {
  const { addToCart } = useCart()
  const [imageError, setImageError] = useState(false)

  const handleImageError = () => {
    setImageError(true)
  }

  return (
    <div style={styles.card}>
      <div style={styles.imageContainer}>
        <img 
          src={product.image} 
          alt={product.title} 
          style={styles.image}
          onError={handleImageError}
          loading="lazy"
        />
        {imageError && <div style={styles.imagePlaceholder}>Image Not Available</div>}
      </div>

      <h3 style={styles.title}>{product.title}</h3>
      <p style={styles.price}>₹ {product.price.toLocaleString()}</p>

      <button onClick={() => addToCart(product)} style={styles.button}>
        Add to Cart
      </button>
    </div>
  )
}

const styles = {
  card: {
    border: '1px solid #e0e0e0',
    padding: '15px',
    borderRadius: '12px',
    textAlign: 'center',
    backgroundColor: '#fff',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    overflow: 'hidden'
  },
  imageContainer: {
    width: '100%',
    height: '280px',
    overflow: 'hidden',
    borderRadius: '8px',
    marginBottom: '15px',
    backgroundColor: '#f5f5f5',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block'
  },
  imagePlaceholder: {
    color: '#999',
    fontSize: '14px',
    fontWeight: '500'
  },
  title: {
    fontSize: '16px',
    fontWeight: '600',
    marginBottom: '8px',
    minHeight: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  price: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: '15px'
  },
  button: {
    marginTop: 'auto',
    padding: '12px',
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
    borderRadius: '6px',
    fontWeight: '600',
    transition: 'background-color 0.2s ease'
  }
}

export default ProductCard
