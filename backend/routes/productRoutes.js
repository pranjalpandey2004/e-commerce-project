const express = require('express')
const Product = require('../models/Product')

const router = express.Router()

// GET all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find()
    res.json(products)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})
// ADD product
router.post('/', async (req, res) => {
  try {
    const { title, price, image } = req.body

    const product = await Product.create({
      title,
      price,
      image
    })

    res.status(201).json(product)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})


module.exports = router