const { asyncErrorHandler } = require("../middleware/asyncErrorHandler");
const {
  uploadContentCloudinary,
  deleteContent,
} = require("../middleware/cloudinary");
const { user } = require("../model/user");
const Errorhandler = require("../util/errorhandler");
const sendEmail = require("../util/sendEmail");
const sendJwt = require("../util/sendJwtToken");
user;

const crypto = require("crypto");
const registerUser = asyncErrorHandler(async (req, res, next) => {
  const { name, email, password, phoneNo } = req.body;
  let userInfo = {};
  if (req.files?.length) {

    const cloudinaryResponse = await uploadContentCloudinary(req.files);
    userInfo = {
      name: name,
      email: email,
      password: password,
      phoneNo: phoneNo,
      avatar: {
        public_id: cloudinaryResponse[0].public_id,
        url: cloudinaryResponse[0].url,
      },
    };
  } else {
    userInfo = {
      name: name,
      email: email,
      password: password,
      phoneNo: phoneNo,
    };
  }

  const newuser = await user.create(userInfo);
  sendJwt(newuser, 200, res, "account successfully created");
});

const loginuser = asyncErrorHandler(async (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return next(new Errorhandler("Please Enter Email & Password"));
  }
  const newuser = await user.findOne({ email }).select("+password");

  if (!newuser) {
    return next(new Errorhandler("Invalid email or password"));
  }
  const isPasswordMatched = await newuser.PasswordMatched(password);

  if (!isPasswordMatched) {
    return next(new Errorhandler("invalid email or password"));
  }

  sendJwt(newuser, 200, res, "login successfully");
});

const logout = (req, res) => {
  res.cookie("token", null, {
    expires: new Date(Date.now()),
  });
  res.status(200).json({
    success: true,
    message: "logout succesfully",
  });
};

const forgotPassword = asyncErrorHandler(async (req, res, next) => {
  const User = await user.findOne({ email: req.body.email });
  
  if (!User) {
    return next(new Errorhandler("User not found", 404));
  }
  const resetToken = User.getResetPasswordToken();

  await User.save({ validateBeforeSave: false });
  const resetPasswordUrl = `${req.protocol}://${process.env.CLINET_PORT}/resetpassword/${resetToken}`;
  const message = `Your password reset token is :-\n\n${resetPasswordUrl}\n\nif you have not requested this email then ,please ignore it`;
  try {
    await sendEmail({
      email: User.email,
      subject: "MyStore Password Recovery",
      message,
    });
    return res.status(201).json({
      message: `successfully send email in ${req.body.email}`,
      success: true,
    });
  } catch (error) {
    User.resetPasswordToken = undefined;
    User.resetPasswordExpire = undefined;
    await User.save({ validateBeforeSave: false });

    return next(new Errorhandler(error.message, 500));
  }
});

const resetPassword = asyncErrorHandler(async (req, res, next) => {
  const { password, confirmPassword } = req.body;

  const resetPasswordToken = crypto
    .createHash("sha256")
    .update(req.params.token)
    .digest("hex");
  const User = await user.findOne({
    resetPasswordToken,
    resetPasswordExpire: { $gt: Date.now() },
  });

  if (!User) {
    return next(new Errorhandler("user not found", 404));
  }
  if (password !== confirmPassword) {
    return next(
      new Errorhandler("confirm password doesn't match actual password")
    );
  }
  try {
    User.password = password;
    User.resetPasswordToken = undefined;
    User.resetPasswordExpire = undefined;
    await User.save({ validateBeforeSave: false });
    sendJwt(User, 200, res, "password successfully changed");
  } catch (error) {
    return next(new Errorhandler(error.message, 500));
  }
});

const updatePassword = asyncErrorHandler(async (req, res, next) => {
  const { confirmPassword, newPassword, oldPassword } = req.body;

  const User = await user.findOne({ _id: req.User._id });

  if (!User) {
    return next(new Errorhandler("user not found", 404));
  }

  const isPasswordMatched = await User.PasswordMatched(oldPassword);

  if (!isPasswordMatched) {
    return next(new Errorhandler("old password is incorrect", 402));
  }
  if (confirmPassword !== req.body.newPassword) {
    return next(
      new Errorhandler("confirm password doesn't match actual password")
    );
  }
  try {
    User.password = newPassword;
    await User.save({ validateBeforeSave: false });
    sendJwt(User, 200, res, "password successfully changed");
  } catch (error) {
    return next(new Errorhandler(error.message, 500));
  }
});

const userDetail = asyncErrorHandler(async (req, res) => {
  const User = await user.findOne({ _id: req.User.id });

  return res.status(200).json({ success: true, data: User });
});

const updateUserDetail = asyncErrorHandler(async (req, res) => {
  const updateInfo = {};
  for (key in req.body) {
    if (key != "password") {
      updateInfo[key] = req.body[key];
    }
  }
  if (req.files) {
    const cloudinaryResponse = await uploadContentCloudinary(req.files);
    updateInfo["avatar"] = {
      public_id: cloudinaryResponse[0].public_id,
      url: cloudinaryResponse[0].url,
    };

    if (req.User.avatar?.public_id) {
      await deleteContent(req.User.avatar.public_id);
    }
  }

  const User = await user.findByIdAndUpdate({ _id: req.User.id }, updateInfo, {
    runValidators: true,
    new: true,
    useFindModify: false,
  });
  return res
    .status(200)
    .json({ success: true, message: "successfully updated", User });
});

const getAllUser = asyncErrorHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = limit * (page - 1);
  const totalPages = await user.find().count();
  const Users = await user
    .find()
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });
  res
    .status(201)
    .json({
      success: true,
      data: Users,
      totalPages: Math.ceil(totalPages / limit)
    });
});

const getSingleUser = asyncErrorHandler(async (req, res) => {
  const User = await user.findById(req.params.id);
  if (!User) {
    return res.status(404).json({ success: false, message: "user not found" });
  }
  return res.status(201).json({ success: true, data: User });
});

const updateUserRole = asyncErrorHandler(async (req, res) => {

  const User = await user.findByIdAndUpdate(
    { _id: req.params.id },
    {role:req.body.role},
    {
      runValidators: true,
      new: true,
      useFindModify: false,
    }
  );
  return res
    .status(200)
    .json({ success: true, message: " user successfully updated " });
});

const deleteUser = asyncErrorHandler(async (req, res) => {
  const User = await user.findByIdAndRemove({ _id: req.params.id });

  if (!User) {
    return res.status(404).json({ success: false, message: "user not found" });
  }
  return res
    .status(200)
    .json({ success: true, message: "  user succefully deteleted" });
});

module.exports = {
  registerUser,
  loginuser,
  logout,
  forgotPassword,
  resetPassword,
  userDetail,
  updateUserDetail,
  updatePassword,
  getAllUser,
  getSingleUser,
  updateUserRole,
  deleteUser,
};
