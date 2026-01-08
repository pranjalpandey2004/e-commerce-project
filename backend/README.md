# 🛒 MERN E-Commerce Backend

Backend API for the e-commerce application built with Node.js, Express, MongoDB, and Stripe.

## 🚀 Features
- RESTful API for products and orders
- MongoDB database integration
- Stripe payment processing
- Webhook handling for payment events
- Product seeding on startup
- CORS enabled for frontend integration

## 🛠 Tech Stack
- **Backend**: Node.js + Express
- **Database**: MongoDB Atlas
- **Payment**: Stripe API
- **Environment**: dotenv

## ⚙️ Setup & Installation

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Environment Variables
Create a `.env` file with:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
```

### 3. Start Server
```bash
npm run dev
```

Server will run on `http://localhost:5000`

### 4. Seed Database (Optional)
```bash
node seed.js
```

## 📁 Project Structure

```
backend/
├── controllers/
│   └── productController.js
├── models/
│   ├── Order.js
│   └── Product.js
├── routes/
│   ├── orderRoutes.js
│   ├── paymentRoutes.js
│   ├── productRoutes.js
│   └── webhookRoutes.js
├── .env
├── .env.example
├── package.json
├── seed.js
└── server.js
```

## 🔗 API Endpoints

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Add new product

### Orders
- `POST /api/orders/confirm` - Confirm order after payment

### Payments
- `POST /api/payments/create-checkout-session` - Create Stripe checkout session

### Webhooks
- `POST /api/webhook/stripe` - Handle Stripe webhook events

## 📦 Dependencies

```json
{
  "cors": "^2.8.5",
  "dotenv": "^17.2.3",
  "express": "^5.2.1",
  "mongoose": "^9.1.2",
  "stripe": "^18.3.0",
  "nodemon": "^3.1.11"
}
```

## 🔐 Environment Setup

1. **MongoDB**: Get connection string from [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. **Stripe**: Get API keys from [Stripe Dashboard](https://dashboard.stripe.com/test/apikeys)
3. **Webhook Secret**: Set up webhook endpoint in Stripe dashboard

## 🧪 Testing

Test the API using:
- Postman
- Thunder Client
- cURL commands

Example:
```bash
curl http://localhost:5000/api/products
```

## 🚦 Server Status

When running successfully, you should see:
```
MongoDB connected
Server running on port 5000
```
