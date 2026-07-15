# React E-Commerce Platform

A full-stack e-commerce clothing store with product browsing, cart management, secure checkout, and an admin dashboard — built with the MERN-style stack (React, Node.js, Express, MongoDB).

## Repository Structure

```
react-ecommerce/
├── ecommerceFrontend/    # React + Vite client (UI, cart, checkout flow)
└── ecommerce_backend/    # Node.js + Express REST API (auth, products, orders, payments)
```

Each folder has its own README with detailed setup steps, features, and API documentation:

- [Frontend README](./ecommerceFrontend/README.md)
- [Backend README](./ecommerce_backend/README.md)

## Tech Stack

| Layer     | Technologies                                              |
|-----------|-----------------------------------------------------------|
| Frontend  | React, Vite, JavaScript (ES6+), CSS                       |
| Backend   | Node.js, Express.js, REST APIs                            |
| Database  | MongoDB (Mongoose)                                        |
| Auth      | JWT (JSON Web Tokens), bcrypt password hashing            |
| Payments  | Stripe                                                    |
| Media     | Cloudinary (image upload & storage), Multer               |

## Key Features

- Product catalog with browsing, search, and detail pages
- Cart management with quantity updates, synced across the UI
- Multi-step checkout flow with Stripe payment integration
- User registration and login with JWT authentication
- Admin capabilities: product management, order processing
- Image uploads handled via Multer + Cloudinary

## Quick Start

1. **Backend**

   ```bash
   cd ecommerce_backend
   npm install
   cp config/config.env.example config/config.env   # then fill in your own values
   npm start
   ```

2. **Frontend**

   ```bash
   cd ecommerceFrontend
   npm install
   cp .env.example .env                              # then fill in your own values
   npm run dev
   ```

3. Open `http://localhost:5173` in your browser.

> **Note:** No real credentials are committed to this repository. Copy the `.example` files and supply your own MongoDB URI, JWT secret, Stripe keys, and Cloudinary credentials.

## Author

**Shivraj Mane** — MCA student & full-stack developer
