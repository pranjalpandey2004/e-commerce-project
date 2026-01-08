const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema({
  products: [
    {
      productId: String,
      title: String,
      price: Number,
      quantity: Number
    }
  ],
  totalAmount: Number,
  paymentStatus: {
    type: String,
    default: 'pending'
  },
  stripeSessionId: String
}, { timestamps: true })

module.exports = mongoose.model('Order', orderSchema)
