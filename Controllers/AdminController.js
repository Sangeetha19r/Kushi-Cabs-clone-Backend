const User = require("../Model/AdminModel");
const asynHandler = require("express-async-handler");
const { genToken } = require("../Utils/GenToken");

// Register
exports.register = asynHandler(async (req, res) => {
  const { email, password } = req.body;

  // Check if user exists
  let existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(409).json({ message: "User already exists" });
  }

  // Create user (password will be hashed automatically)
  let newUser = await User.create({ email, password });

  // Generate token
  let token = await genToken(newUser._id);
  if (!token) {
    await User.deleteOne({ _id: newUser._id });
    return res.status(500).json({ message: "Error generating token" });
  }

  newUser = await User.findById(newUser._id).select({ password: 0 });

  res.status(201).json({
    status: "Success",
    message: "User registered successfully",
    data: newUser,
    token,
  });
});

// Login
exports.login = asynHandler(async (req, res) => {
  const { email, password } = req.body;

  // Check if email and password are provided
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  let existingUser = await User.findOne({ email });
  if (!existingUser) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  // Compare password
  const isPasswordValid = await existingUser.comparePassword(password);
  if (!isPasswordValid) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  // Generate token
  let token = await genToken(existingUser._id);
  
  // Remove password from user data
  const userWithoutPassword = await User.findById(existingUser._id).select({ password: 0 });

  res.status(200).json({
    status: "Success",
    message: "Login successful",
    data: userWithoutPassword,
    token,
  });
});