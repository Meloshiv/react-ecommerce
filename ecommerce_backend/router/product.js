const express = require("express");
const {
  createProduct,
  updateProduct,
  deleteProduct,
  singleProductDetails,
  authenticateuser,
  createProductRewies,
  getAllReviews,
  getAllProduct,
  deleteReviews,
  latestProduct,
} = require("../controller/proudct");
const {
  isAuthenticatedUser,
  authoriseUserRole,
} = require("../middleware/authication");
const passport = require("passport");
const upload=require("../middleware/multer")
// using passport js authentication
// const { isathorise } = require('../controller/passport');

const router = express.Router();
router.route("/products").get(getAllProduct);
router
  .route("/admin/product/new")
  .post(upload.array("images"),isAuthenticatedUser, authoriseUserRole("admin"), createProduct);
router
  .route("/admin/product/:id")
  .patch(upload.array("images"),isAuthenticatedUser, authoriseUserRole("admin"), updateProduct);

router
  .route("/admin/product/:id")
  .delete(isAuthenticatedUser, authoriseUserRole("admin"), deleteProduct);
router
  .route("/product/reviews/:id")
  .put(isAuthenticatedUser, createProductRewies);
router.route("/reviews/:id").get(getAllReviews).delete(deleteReviews);

router.route("/product/:id").get(singleProductDetails);
router.route("/products/new").get(latestProduct);

module.exports = router;
