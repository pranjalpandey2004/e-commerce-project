# 🛒 MERN E-Commerce Application

A full-stack e-commerce web application built using the MERN stack with Stripe payment integration.

## 🚀 Features
- Product listing from MongoDB
- Cart with quantity management
- Dynamic total calculation
- Stripe Checkout integration
- Order creation & payment handling
- Admin product addition
- Responsive UI

## 🛠 Tech Stack
- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **Database**: MongoDB Atlas
- **Payments**: Stripe (Test Mode)

## 📁 Project Structure

```
e-commerce/
├── backend/           # Node.js + Express API
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
└── frontend/          # React + Vite
    ├── src/
    │   ├── components/
    │   ├── context/
    │   ├── pages/
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

## ⚙️ Setup Instructions

### Backend Setup
```bash
cd backend
npm install
```

Create `.env` file:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
```

Start backend:
```bash
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 🌐 Access the Application

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:5000

## 🔑 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/database
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

## 📦 Installation

1. **Clone or navigate to the project**
```bash
cd e-commerce
```

2. **Install backend dependencies**
```bash
cd backend
npm install
```

3. **Install frontend dependencies**
```bash
cd frontend
npm install
```

4. **Set up environment variables** in `backend/.env`

5. **Start both servers**

Backend:
```bash
cd backend
npm run dev
```

Frontend:
```bash
cd frontend
npm run dev
```

## 🧪 Testing

1. Open http://localhost:5173 in your browser
2. Browse products on the home page
3. Add products to cart
4. Proceed to checkout
5. Use Stripe test card: `4242 4242 4242 4242`

## 📝 API Endpoints

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Add new product

### Orders
- `POST /api/orders/confirm` - Confirm order

### Payments
- `POST /api/payments/create-checkout-session` - Create checkout

## 🎯 Features in Detail

### Frontend
- Product listing with images
- Shopping cart with quantity controls
- Responsive design
- React Router for navigation
- Context API for state management

### Backend
- RESTful API
- MongoDB database
- Stripe payment integration
- Webhook handling
- CORS enabled

## 🔒 Security Notes

- Never commit `.env` files
- Use test mode for Stripe during development
- Validate all inputs on the backend

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Check your MongoDB Atlas IP whitelist
- Verify connection string in `.env`

### Stripe Payment Issues
- Ensure Stripe keys are correct
- Use test mode keys for development
- Check webhook secret configuration

### Port Already in Use
```bash
# Kill process on port 5000
npx kill-port 5000

# Kill process on port 5173
npx kill-port 5173
```

## 📄 License

This project is for educational purposes.

## 👨‍💻 Development

Built with ❤️ using the MERN stack
