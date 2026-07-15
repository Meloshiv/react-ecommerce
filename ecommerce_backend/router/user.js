const express = require("express");
const {
  registerUser,
  loginuser,
  logout,
  forgotPassword,
  resetPassword,
  userDetail,
  updateUserDetail,
  getAllUser,
  getSingleUser,
  updateUserRole,
  deleteUser,
  updatePassword,
} = require("../controller/user");
const upload=require("../middleware/multer")
const {
  isAuthenticatedUser,
  authoriseUserRole,
} = require("../middleware/authication");


const router = express.Router();
router.route("/register").post(upload.array("avatar"),registerUser);
router.route("/login").post(loginuser);
router.route("/logout").post(isAuthenticatedUser, logout);
router.route("/password/forgot").put(forgotPassword);
router.route("/password/reset/:token").put(resetPassword);
router.route("/password/update").put(isAuthenticatedUser,updatePassword)
router.route("/user").get(isAuthenticatedUser, userDetail);
router.route("/user/detailUpdate").put(upload.array("avatar"),isAuthenticatedUser,updateUserDetail)


router
  .route("/admin/user/allUser")
  .get(isAuthenticatedUser, authoriseUserRole("admin"), getAllUser);
router
  .route("/admin/user/:id")
  .get(isAuthenticatedUser, authoriseUserRole("admin"),getSingleUser)
  .put(isAuthenticatedUser, authoriseUserRole("admin"),updateUserRole)
  .delete(isAuthenticatedUser, authoriseUserRole("admin"),deleteUser);
;

module.exports = router;
