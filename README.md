# 🛍️ ShopNest – E-Commerce Web Application

**ShopNest** is a full-stack e-commerce web application built using React, Node.js, Express.js, and MongoDB. It provides a simple and user-friendly shopping experience where users can browse products, manage their cart, authenticate their accounts, and place orders with Cash on Delivery.

🌐 **Live Demo:** https://shopnest-hzna.onrender.com

---

## ✨ Features

- 🔐 **User Authentication** – Secure signup and login using JWT.
- 🛒 **Shopping Cart** – Add and manage products in the cart.
- 📦 **Product Browsing** – Browse products and explore available categories.
- 💳 **Cash on Delivery** – Place orders with Cash on Delivery.
- 📋 **My Orders** – View previously placed orders.
- 🔒 **Protected Routes** – Secure access to user-specific features.
- 📱 **Responsive UI** – Clean and user-friendly shopping interface.
- ☁️ **Cloud Database** – MongoDB Atlas integration.
- 🚀 **Live Deployment** – Frontend and backend deployed together on Render.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- React Router DOM
- JavaScript
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Cookie Parser

### Deployment & Tools
- MongoDB Atlas
- Render
- Git & GitHub
- VS Code

## 📂 Project Structure

```text
shopnest/
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── seed.js
│   └── package.json
│
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Ayush88811/shopnest.git
```

### 2. Navigate to Project Directory

```bash
cd shopnest
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

## 🔑 Environment Variables

Create a `.env` file inside the `backend` directory.

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```

Replace the placeholder values with your actual MongoDB Atlas connection string and a secure JWT secret.

**Important:** Never commit your `.env` file or expose database credentials and secret keys publicly.

## ▶️ Run Locally

### Start Backend

Open a terminal:

```bash
cd backend
npm run dev
```

### Start Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Open your browser:

```text
http://localhost:5173
```

## 🌐 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API status |
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/products` | Fetch products |
| GET/POST | `/api/orders` | Manage orders |

*Note: Authentication and order route details depend on the implemented backend routes.*

## 🚀 Deployment

ShopNest is deployed on **Render** using a single Web Service.

- Frontend: React + Vite production build
- Backend: Node.js + Express.js
- Database: MongoDB Atlas

**Live Application:** https://shopnest-hzna.onrender.com

## 👨‍💻 Author

**Ayush Verma**

- GitHub: https://github.com/Ayush88811
- Portfolio: https://ayushportfolio24.vercel.app
- LinkedIn: https://www.linkedin.com/in/cayush-verma

---

⭐ If you like this project, consider giving it a star on GitHub!

**Built with ❤️ by Ayush Verma**
