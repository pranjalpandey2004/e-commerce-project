import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'

function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data)
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <h2 style={{ padding: '20px' }}>Loading products...</h2>
  }

  return (
    <div style={styles.container}>
      {products.map(product => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  )
}

const styles = {
  container: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '40px',
    padding: '40px 30px',
    width: '100%',
    maxWidth: '1500px',
    margin: '0 auto',
    boxSizing: 'border-box'
  }
}

export default Home
