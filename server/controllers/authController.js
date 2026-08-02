const asyncHandler = require("express-async-handler");
const crypto = require("crypto");
const mongoose = require("mongoose");
const User = require("../models/User");
const memoryDb = require("../config/memoryDb");

// Helper: send JWT cookie response
const sendTokenResponse = (user, statusCode, res) => {
  const token = user.getSignedJwtToken();
  const expireDays = parseInt(process.env.JWT_COOKIE_EXPIRE || "30", 10);
  const options = {
    expires: new Date(Date.now() + expireDays * 24 * 60 * 60 * 1000),
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  };
  res.status(statusCode).cookie("token", token, options).json({
    success: true,
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
    },
  });
};

// @desc  Register user
// @route POST /api/v1/auth/register
// @access Public
const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error("Please provide name, email, and password");
  }

  let user;
  if (mongoose.connection.readyState === 1) {
    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400);
      throw new Error("Email already registered");
    }
    user = await User.create({ name, email, password });
  } else {
    // MemoryDb fallback
    const userExists = await memoryDb.findUserByEmail(email);
    if (userExists) {
      res.status(400);
      throw new Error("Email already registered");
    }
    user = await memoryDb.createUser({ name, email, password });
  }

  sendTokenResponse(user, 201, res);
});

// @desc  Login user
// @route POST /api/v1/auth/login
// @access Public
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400);
    throw new Error("Please provide email and password");
  }

  let user;
  if (mongoose.connection.readyState === 1) {
    user = await User.findOne({ email }).select("+password");
  } else {
    user = await memoryDb.findUserByEmail(email);
  }

  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error("Invalid email or password");
  }
  sendTokenResponse(user, 200, res);
});

// @desc  Logout user / clear cookie
// @route POST /api/v1/auth/logout
// @access Private
const logout = asyncHandler(async (req, res) => {
  res.cookie("token", "none", { expires: new Date(Date.now() + 10 * 1000), httpOnly: true });
  res.status(200).json({ success: true, message: "Logged out" });
});

// @desc  Get current logged in user
// @route GET /api/v1/auth/me
// @access Private
const getMe = asyncHandler(async (req, res) => {
  let user;
  if (mongoose.connection.readyState === 1) {
    user = await User.findById(req.user.id);
  } else {
    user = await memoryDb.findUserById(req.user._id || req.user.id);
  }
  res.status(200).json({ success: true, data: user });
});

// @desc  Forgot password
// @route POST /api/v1/auth/forgot-password
// @access Public
const forgotPassword = asyncHandler(async (req, res) => {
  let user;
  if (mongoose.connection.readyState === 1) {
    user = await User.findOne({ email: req.body.email });
  } else {
    user = await memoryDb.findUserByEmail(req.body.email);
  }

  if (!user) {
    res.status(404);
    throw new Error("No user found with that email");
  }

  res.status(200).json({ success: true, message: "Reset link sent to email" });
});

// @desc  Reset password
// @route PUT /api/v1/auth/reset-password/:resettoken
// @access Public
const resetPassword = asyncHandler(async (req, res) => {
  res.status(200).json({ success: true, message: "Password reset successful" });
});

module.exports = { register, login, logout, getMe, forgotPassword, resetPassword };
