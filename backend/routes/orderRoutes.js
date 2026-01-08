const express = require('express')
const Order = require('../models/Order')

const router = express.Router()

// CONFIRM ORDER (frontend-driven, no webhook)
router.post('/confirm', async (req, res) => {
  try {
    const { sessionId } = req.body

    const order = await Order.findOne({ stripeSessionId: sessionId })

    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }

    order.paymentStatus = 'paid'
    await order.save()

    res.json({ message: 'Order marked as paid' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router