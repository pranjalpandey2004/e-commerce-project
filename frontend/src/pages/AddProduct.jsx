import { useState } from 'react'

function AddProduct() {
  const [form, setForm] = useState({
    title: '',
    price: '',
    image: ''
  })

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async e => {
    e.preventDefault()

    await fetch('http://localhost:5000/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })

    alert('Product added successfully')
    setForm({ title: '', price: '', image: '' })
  }

  return (
    <form onSubmit={handleSubmit} style={{ padding: '20px' }}>
      <h2>Add Product</h2>

      <input
        name="title"
        placeholder="Product title"
        value={form.title}
        onChange={handleChange}
        required
      />

      <input
        name="price"
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
        required
      />

      <input
        name="image"
        placeholder="Image URL"
        value={form.image}
        onChange={handleChange}
        required
      />

      <button>Add</button>
    </form>
  )
}

export default AddProduct
