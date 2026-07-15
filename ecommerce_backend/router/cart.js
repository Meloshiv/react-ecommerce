const express = require("express");
const {
  addProductToCart,
  getAllcartItem,
  detletCartItem,
  updateProductQuantity,
  clearCart,
} = require("../controller/cart");
const { isAuthenticatedUser } = require("../middleware/authication");
const router = express.Router();
router.route("/cart/addProduct").put(isAuthenticatedUser, addProductToCart);
router.route("/cart/allItems").get(isAuthenticatedUser, getAllcartItem);
router
  .route("/cart/deleteItem/:id")
  .delete(isAuthenticatedUser, detletCartItem);
router.route("/cart/update").put(isAuthenticatedUser, updateProductQuantity);
router.route("/cart/clearCart").delete(isAuthenticatedUser,clearCart);

module.exports = router;
