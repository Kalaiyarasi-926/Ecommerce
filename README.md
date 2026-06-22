# E-Commerce Web Application (MERN Stack)

A full-stack e-commerce project with:
- Product catalog
- Add to cart
- Checkout and order tracking
- User authentication
- Admin dashboard for product and order management

## Tech Stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB

## Folder Structure
- `backend` → Express API, MongoDB models, authentication, product & order routes
- `frontend` → React UI with cart, checkout, orders, admin panel

## Setup Instructions

### 1) Backend setup
```bash
cd backend
npm install
cp .env.example .env
```
Edit `.env` if needed.

Start MongoDB locally, then seed demo data:
```bash
npm run seed
npm run dev
```
Backend runs at `http://localhost:5000`

### 2) Frontend setup
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`

## Demo Admin Login
- Email: `admin@example.com`
- Password: `admin123`

## Normal User Flow
1. Register a new account.
2. Browse products.
3. Add products to cart.
4. Checkout and place order.
5. View order status in **My Orders**.

## Admin Flow
1. Login using the admin credentials above.
2. Open **Admin** page.
3. Add new products.
4. View all orders and update order status.
