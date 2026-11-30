# ShopNest – MERN E-commerce Store

React (Vite) + Express + MongoDB. Features: product listing with search/category filter, product details, cart (localStorage), checkout with Cash on Delivery, user registration/login (JWT in HTTP-only cookie, bcrypt), order history, admin dashboard (product CRUD, all orders, status updates).

## Run it
Needs Node 18+ and MongoDB running locally (or an Atlas URI in `backend/.env`).

```bash
# 1) backend
cd backend
npm install
npm run seed      # sample products + demo accounts
npm run dev       # http://localhost:5000

# 2) frontend (new terminal)
cd frontend
npm install
npm run dev       # http://localhost:5173
```

Demo logins: admin@shopnest.com / admin123, user@shopnest.com / user123

## API
- POST /api/auth/register | login | logout, GET /api/auth/me
- GET /api/products?search=&category=, GET /api/products/:id, POST/PUT/DELETE (admin)
- POST /api/orders, GET /api/orders/mine, GET /api/orders (admin), PUT /api/orders/:id/status (admin)
