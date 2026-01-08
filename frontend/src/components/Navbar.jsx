import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Navbar() {
  const { cartItems } = useCart()

  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  )

  return (
    <nav style={styles.nav}>
      <h2>ShopCart</h2>

      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/cart" style={styles.link}>
          Cart 🛒 <span style={styles.count}>{totalItems}</span>
        </Link>
        <Link to="/add-product" style={styles.addProductBtn}>
          + Add Product
        </Link>
      </div>
    </nav>
  )
}

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 40px',
    backgroundColor: '#0f172a',
    color: 'white',
    width: '100%',
    boxSizing: 'border-box'
  },
  logo: {
    fontSize: '22px'
  },
  links: {
    display: 'flex',
    gap: '20px'
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '16px'
  },
  count: {
    backgroundColor: 'red',
    padding: '2px 8px',
    borderRadius: '50%',
    marginLeft: '5px'
  },
  addProductBtn: {
    padding: '8px 14px',
    background: 'linear-gradient(135deg, #22c55e, #16a34a)',
    color: '#fff',
    fontWeight: '600',
    borderRadius: '6px',
    textDecoration: 'none',
    fontSize: '14px',
    boxShadow: '0 4px 10px rgba(34, 197, 94, 0.35)',
    transition: 'all 0.25s ease'
  }
}

export default Navbar
