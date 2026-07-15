# Ecommerce Backend Node.js Project

## Description
This is the backend service for an eCommerce website. It is built using Node.js and Express, with MongoDB as the database. The backend handles user authentication, product management, order processing, and more. Key functionalities include secure user authentication using JWT, file uploads using Multer, and image storage with Cloudinary.

## Table of Contents
- [Installation](#installation)
- [Usage](#usage)
- [Features](#features)
  - [User Features](#user-features)
  - [Admin Features](#admin-features)
- [Technologies Used](#technologies-used)
- [Environment Variables](#environment-variables)
- [API Endpoints](#api-endpoints)
- [License](#license)

## Installation
1. Clone the repository to your local machine.
```bash
git clone https://github.com/mahesh95-git/ecommerce_backend

```
2. Navigate to the project directory.
```bash
cd ecommercebackend
```
3. Install dependencies.
```bash
npm i
```
### Usage
1. Set up the required environment variables (see Environment Variables).

2. Start the development server.
```bash
npm run dev

```
## Features
### User Features
- Authentication: Users can sign up, log in, and log out securely  using JWT tokens.
- Profile Management: Users can view and update their profile - information.
- Product Browsing: Users can browse products and view details of each product.
- Shopping Cart: Users can add products to their cart, update - quantities, and remove items.
- Order Processing: Users can place orders and view their order - history.
### Admin Features
- Add New Product: Admin users can add new products to the store,  including details such as name, description, price, and images.
- View All Users: Admin users can view a list of all registered  users and their details.
- View All Products: Admin users can view a list of all products  available in the store, including details such as name, description, price, and stock.
- View All Transactions: Admin users can view a list of all transactions made on the website, including details such as order  ID, date, products purchased, and total amount.
- Update Product: Admin users can update the details of existing products, including name, description, price, and images.
- Manage Users: Admin users can manage user accounts, including  activating, deactivating, or deleting accounts as needed.
- Revenue and Activity Analysis: Admin users can view transaction  and revenue data for the past 12 months and compare revenue,product additions, user registrations, and transaction data between any two specific months.

## Technologies Used
- Node.js
- Express
- MongoDB
- Mongoose
- Multer
- Cloudinary
- bcrypt
- JWT (JSON Web Tokens)
## Environment Variables
Create a confing.env file in the confing directory and add the following environment variables:
```bash
PORT=4000
MONGO_URI=YOUR_MONGO_URI
JWT_EXPIRE="10d"
JWT_SECRET=YOUR_JWT_SECRET
COOKIE_EXPIRE=10
HOST=smtp.gmail.com
SMPT_PORT=465
SMPT_SERVICE=gmail
SMPT_MAIL=YOUR_SMPT_MAIL
SMPT_PASSWORD==YOUR_SMPT_PASSWORD
STRIPE_SECRET_KEY=YOUR_STRIPE_SECRET_KEY
CLOUD_NAME=YOUR_CLOUD_NAME
API_KEY=YOUR_CLOUD_API_KEY
API_SECRET=YOUR_CLOUD_API_SECRET_kEY

```
## API Endpoints
### Authentication
- POST /api/auth/register: Register a new user.
- POST /api/auth/login: Log in an existing user.
- POST /api/auth/logout: Log out the current user.
- PUT /api/auth/password/forgot: Request password reset.
- PUT /api/auth/password/reset/: Reset password.
- PUT /api/auth/password/update: Update password.


### User Management
- GET /api/user : Get the current user's profile.
- PUT /api/user/detailUpdate : Update the current user's profile.
- GET /api/admin/user/allUser : Get a list of all users (admin only).
- GET /api/admin/user/:id : Get details of a specific user (admin only).
- PUT /api/admin/user/:id : Update a user's role (admin only).
- DELETE /api/admin/user/:id : Delete a user (admin only).
### Products
- GET /api/products : Get a list of all products.
- GET /api/product/:id : Get details of a specific product.
- POST /api/admin/product/new : Add a new product (admin only).
- PATCH /api/admin/product/:id : Update an existing product (admin only).
- DELETE /api/admin/product/:id : Delete a product (admin only).
- PUT /api/product/reviews/:id : Create or update a product review.
- GET /api/reviews/:id : Get all reviews of a product.
- DELETE /api/reviews/:id : Delete a review.
- GET /api/products/new : Get the latest products.
### Orders
- POST /api/order/new : Place a new order.
- GET /api/order/me : Get the current user's order history.
- GET /api/order/:id : Get details of a specific order.
- GET /api/admin/order/allOrders : Get a list of all orders (admin only).
- PUT /api/admin/order/:id : Update an order (admin only).
- DELETE /api/admin/order/:id : Delete an order (admin only).
- Cart
- PUT /api/cart/addProduct : Add a product to the cart.
- GET /api/cart/allItems : Get all items in the cart.
- DELETE /api/cart/deleteItem/:id : Delete an item from the cart.
- PUT /api/cart/update : Update the quantity of a product in the cart.
- DELETE /api/cart/clearCart: Clear the cart.
### Payments
- POST /api/create-payment-intent: Create a payment intent.
### Admin
- GET /api/admin/analyses: Get revenue and activity analysis data  (admin only).

## Frontend Repository
https://github.com/mahesh95-git/ecommerceFrontend
## 🔗 Links

[![linkedin](https://img.shields.io/badge/linkedin-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/maheshrathod/)
