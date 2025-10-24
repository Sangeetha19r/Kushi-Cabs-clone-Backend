const jwt = require("jsonwebtoken");
const User = require("../Model/User"); // Make sure this is the correct model
const asyncHandler = require("express-async-handler");

const auth = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer")) {
    return res.status(401).json({ message: "Unauthorized, no token" });
  }

  const token = authHeader.split(" ")[1];

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized, invalid token" });
  }

  const user = await User.findById(decoded.id);
  if (!user) {
    return res.status(401).json({ message: "No user found, please register" });
  }

  // Attach user info to request
  req.userId = user._id;
  req.user = user; // optional, if you want full user object

  next();
});

module.exports = auth;
