import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Success() {
  const [searchParams] = useSearchParams()
  const { clearCart } = useCart()

  useEffect(() => {
    const sessionId = searchParams.get('session_id')

    if (sessionId) {
      fetch('http://localhost:5000/api/orders/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId })
      })
    }

    clearCart()
  }, [])

  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1>✅ Payment Successful</h1>
      <p>Your order has been placed.</p>
    </div>
  )
}

export default Success
