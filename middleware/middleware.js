import expressAsyncHandler from "express-async-handler";
import User from "../models/user.js";
import jwt from "jsonwebtoken";

export const protect = expressAsyncHandler(async (req, res, next) => {
  try {
    const token = req.cookies?.jwt;
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).select("-password");
    if (!token) {
      res.status(401);
      throw new Error("Not authorized, no token");
    }
    if (!user) {
      res.status(401);
      throw new Error("User not found");
    }
    req.user = user;
    next();
  } catch (error) {
    res.status(401);
    throw new Error("Not authorized, token failed");
  }
});

export const isAdmin = expressAsyncHandler(async (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    res.status(401);
    throw new Error("Not authorized, not admin");
  }
});
