const express = require("express");
const router = express.Router();
const {
  isAuthenticatedUser,
  authoriseUserRole,
} = require("../middleware/authication");
const { analyses } = require("../controller/analyses");
router
  .route("/admin/analyses")
  .get(isAuthenticatedUser, authoriseUserRole("admin"), analyses);
module.exports = router;

