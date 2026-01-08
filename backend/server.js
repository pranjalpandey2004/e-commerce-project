const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()
const webhookRoutes = require('./routes/webhookRoutes')

const app = express()

app.use(cors())
app.use(
  '/api/webhook',
  webhookRoutes
)
app.use(express.json())

// ROUTES
app.use('/api/payments', require('./routes/paymentRoutes'))

app.use('/api/products', require('./routes/productRoutes'))
app.use('/api/orders', require('./routes/OrderRoutes'))

const PORT = process.env.PORT || 5000

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected')
    app.listen(PORT, () =>
      console.log(`Server running on port ${PORT}`)
    )
  })
  .catch(err => console.error(err))
