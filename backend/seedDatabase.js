require('dotenv').config()
const mongoose = require('mongoose')
const Product = require('./models/Product')

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('Connected to MongoDB')
    
    // Delete existing products
    await Product.deleteMany({})
    console.log('Cleared existing products')
    
    // Insert new products
    const products = [
      {
        title: 'iPhone 15',
        price: 79999,
        image: 'https://images.unsplash.com/photo-1592286927505-1def25115558?w=400&h=400&fit=crop'
      },
      {
        title: 'MacBook Air M2',
        price: 114999,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop'
      },
      {
        title: 'Samsung Galaxy S23',
        price: 64999,
        image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop'
      },
      {
        title: 'iPad Pro 12.9"',
        price: 119999,
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=400&fit=crop'
      },
      {
        title: 'Sony WH-1000XM5 Headphones',
        price: 29999,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'
      },
      {
        title: 'Apple Watch Series 9',
        price: 39999,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop'
      },
      {
        title: 'Google Pixel 8 Pro',
        price: 84999,
        image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop'
      },
      {
        title: 'Canon EOS R5 Camera',
        price: 349999,
        image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop'
      }
    ]
    
    await Product.insertMany(products)
    console.log('✅ Products seeded successfully!')
    console.log(`Added ${products.length} products`)
    
    process.exit(0)
  } catch (error) {
    console.error('Error seeding database:', error)
    process.exit(1)
  }
}

seed()
