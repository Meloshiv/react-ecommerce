const sendJwt = (newuser, statuscode, res, message) => {

  const token = newuser.creatJwtToken();
  const options = {
    expires: new Date(
      Date.now() + process.env.COOKIE_EXPIRE * 24 * 60 * 60 * 1000
    ),
    httpOnly: true,
    secure: false,
  };


  res.status(statuscode).cookie("token", token.toString(), options).json({
    success: true,
    newuser,
    token,
  message,
  });
};
module.exports = sendJwt;
