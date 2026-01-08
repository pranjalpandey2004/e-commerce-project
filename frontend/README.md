# 🛒 ShopCart Frontend

This is the React + Vite frontend for the MERN E-Commerce application.

## 🚀 Features
- Product listing from backend
- Shopping cart with quantity management
- Add products to cart
- Checkout with Stripe payment integration
- Success/Cancel payment pages
- Responsive UI

## 🛠 Tech Stack
- **Frontend**: React 18 + Vite
- **Routing**: React Router v7
- **Build Tool**: Vite
- **Payment**: Stripe Checkout

## ⚙️ Setup & Installation

### Install Dependencies
```bash
cd frontend
npm install
```

### Start Development Server
```bash
npm run dev
```

The app will run on `http://localhost:5173`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   └── ProductCard.jsx
├── context/
│   └── CartContext.jsx
├── pages/
│   ├── Home.jsx
│   ├── Cart.jsx
│   ├── AddProduct.jsx
│   ├── Success.jsx
│   └── Cancel.jsx
├── App.jsx
├── main.jsx
├── App.css
└── index.css
```

## 🔗 Backend Connection

Make sure the backend is running on `http://localhost:5000`

- **Get Products**: `GET /api/products`
- **Add Product**: `POST /api/products`
- **Create Payment**: `POST /api/payments/create-checkout-session`
- **Confirm Order**: `POST /api/orders/confirm`

## 🛒 How to Use

1. **Browse Products** - View all products on the home page
2. **Add to Cart** - Click "Add to Cart" button on any product
3. **View Cart** - Click the cart icon in navbar
4. **Manage Quantity** - Use +/- buttons to adjust quantities
5. **Checkout** - Click "Proceed to Payment" to complete the purchase
6. **Add Products** - Click "+ Add Product" to add new items
