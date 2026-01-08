const express = require('express')
const Stripe = require('stripe')
const Order = require('../models/Order')

const router = express.Router()
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

// Create checkout session
router.post('/create-checkout-session', async (req, res) => {
  try {
    const { cartItems } = req.body

    const lineItems = cartItems.map(item => ({
      price_data: {
        currency: 'inr',
        product_data: {
          name: item.title
        },
        unit_amount: item.price * 100
      },
      quantity: item.quantity
    }))

 const session = await stripe.checkout.sessions.create({
  payment_method_types: ['card'],
  line_items: lineItems,
  mode: 'payment',
  success_url: 'http://localhost:5173/success?session_id={CHECKOUT_SESSION_ID}',
  cancel_url: 'http://localhost:5173/cancel'
})



    // Save order (pending)
    await Order.create({
      products: cartItems,
      totalAmount: cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      ),
      stripeSessionId: session.id
    })

    res.json({ url: session.url })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Payment failed' })
  }
})

module.exports = router