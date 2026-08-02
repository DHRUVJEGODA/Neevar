const jwt = require("jsonwebtoken");
const asyncHandler = require("express-async-handler");
const mongoose = require("mongoose");
const User = require("../models/User");
const memoryDb = require("../config/memoryDb");

// Protect routes — requires valid JWT
const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  } else if (req.cookies?.token) {
    token = req.cookies.token;
  }

  if (!token) {
    res.status(401);
    throw new Error("Not authorised — no token");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "neevar_jwt_secret");
    if (mongoose.connection.readyState === 1) {
      req.user = await User.findById(decoded.id).select("-password");
    } else {
      req.user = await memoryDb.findUserById(decoded.id);
    }

    if (!req.user) {
      res.status(401);
      throw new Error("User not found");
    }
    next();
  } catch (err) {
    res.status(401);
    throw new Error(err.message || "Not authorised — token failed");
  }
});

// Admin only
const admin = (req, res, next) => {
  if (req.user?.role === "admin") return next();
  res.status(403);
  throw new Error("Access denied — admin only");
};

module.exports = { protect, admin };
