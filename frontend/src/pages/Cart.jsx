import { useCart } from '../context/CartContext'

function Cart() {
  const { cartItems, increaseQty, decreaseQty } = useCart()

  if (!cartItems || cartItems.length === 0) {
    return <h2 style={{ padding: '20px' }}>Your cart is empty 🛒</h2>
  }

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const handleCheckout = async () => {
    try {
      const res = await fetch(
        'http://localhost:5000/api/payments/create-checkout-session',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ cartItems })
        }
      )

      const data = await res.json()
      window.location.href = data.url
    } catch (error) {
      console.error('Checkout failed', error)
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.items}>
        <h2 style={{ marginBottom: '20px' }}>Shopping Cart ({cartItems.length} items)</h2>
        {cartItems.map(item => (
          <div key={item._id} style={styles.card}>
            <img src={item.image} alt={item.title} style={styles.image} />

            <div style={styles.itemDetails}>
              <h4 style={styles.itemTitle}>{item.title}</h4>
              <p style={styles.itemPrice}>₹ {item.price.toLocaleString()}</p>
              <div style={styles.qty}>
                <button style={styles.qtyButton} onClick={() => decreaseQty(item._id)}>−</button>
                <span style={{ fontWeight: 'bold', minWidth: '30px', textAlign: 'center' }}>{item.quantity}</span>
                <button style={styles.qtyButton} onClick={() => increaseQty(item._id)}>+</button>
              </div>
            </div>

            <div style={styles.subtotal}>
              <div>₹ {(item.price * item.quantity).toLocaleString()}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={styles.summary}>
        <div style={styles.summaryTitle}>Order Summary</div>
        <div style={styles.summaryRow}>
          <span>Subtotal:</span>
          <span>₹ {totalAmount.toLocaleString()}</span>
        </div>
        <div style={styles.summaryRow}>
          <span>Shipping:</span>
          <span>Free</span>
        </div>
        <div style={styles.summaryRow}>
          <span>Tax:</span>
          <span>₹ 0</span>
        </div>
        <div style={styles.totalAmount}>
          <div style={{ fontSize: '14px', fontWeight: '400', marginBottom: '8px', color: '#666' }}>Total Amount</div>
          ₹ {totalAmount.toLocaleString()}
        </div>

        <button style={styles.checkoutBtn} onClick={handleCheckout}>
          Proceed to Payment
        </button>
      </div>
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    gap: '40px',
    padding: '30px',
    width: '100%',
    maxWidth: '1400px',
    margin: '0 auto',
    boxSizing: 'border-box'
  },
  items: {
    flex: 2,
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  card: {
    display: 'flex',
    gap: '20px',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    padding: '20px',
    transition: 'all 0.2s ease'
  },
  image: {
    width: '120px',
    height: '120px',
    objectFit: 'cover',
    borderRadius: '8px',
    flexShrink: 0
  },
  itemDetails: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  itemTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#000'
  },
  itemPrice: {
    fontSize: '16px',
    color: '#2563eb',
    fontWeight: '600'
  },
  subtotal: {
    marginLeft: 'auto',
    fontWeight: 'bold',
    fontSize: '18px',
    color: '#000',
    textAlign: 'right',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '10px'
  },
  summary: {
    flex: 1,
    padding: '30px',
    border: '2px solid #e0e0e0',
    borderRadius: '12px',
    height: 'fit-content',
    backgroundColor: '#fff',
    position: 'sticky',
    top: '100px'
  },
  summaryTitle: {
    fontSize: '22px',
    fontWeight: '700',
    marginBottom: '20px',
    borderBottom: '2px solid #e0e0e0',
    paddingBottom: '15px'
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '12px',
    fontSize: '16px'
  },
  totalAmount: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: '20px',
    paddingTop: '15px',
    borderTop: '2px solid #e0e0e0',
    paddingBottom: '15px'
  },
  checkoutBtn: {
    width: '100%',
    padding: '14px',
    backgroundColor: '#16a34a',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '600',
    borderRadius: '8px',
    transition: 'background-color 0.2s ease'
  },
  qty: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginTop: '10px'
  },
  qtyButton: {
    width: '32px',
    height: '32px',
    border: '1px solid #ddd',
    backgroundColor: '#fff',
    cursor: 'pointer',
    borderRadius: '4px',
    fontWeight: '600'
  }
}

export default Cart
