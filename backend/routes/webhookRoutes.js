const express = require('express')
const Stripe = require('stripe')
const Order = require('../models/Order')

const router = express.Router()
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

// IMPORTANT: raw body needed
router.post(
  '/stripe',
  express.raw({ type: 'application/json' }),
  async (req, res) => {
    const sig = req.headers['stripe-signature']

    let event

    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      )
    } catch (err) {
      console.error('Webhook signature verification failed.')
      return res.status(400).send(`Webhook Error: ${err.message}`)
    }

    // Payment successful
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object

      const order = await Order.findOne({
        stripeSessionId: session.id
      })

      if (order) {
        order.paymentStatus = 'paid'
        await order.save()
        console.log('✅ Order marked as PAID')
      }
    }

    res.json({ received: true })
  }
)

module.exports = router