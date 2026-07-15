const express = require("express");
const product = require("./router/product");
const user = require("./router/user");
const analyses = require("./router/analyses");
const cart = require("./router/cart");
const payment = require("./router/payment");
const cookies = require("cookie-parser");
const order = require("./router/order");
const errorhandl = require("./middleware/error");
const cors = require("cors");
const app = express();
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookies());

app.use("/api/v1", product);
app.use("/api/v1", user);
app.use("/api/v1", cart);
app.use("/api/v1", order);
app.use("/api/v1", payment);
app.use("/api/v1", analyses);
app.use(errorhandl);
module.exports = app;
