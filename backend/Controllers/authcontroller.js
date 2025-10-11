// // backend/controllers/authController.js
// import asyncHandler from "express-async-handler";
// import User from "../models/User.js";

// /**
//  * @desc    Register a new user
//  * @route   POST /api/auth/signup
//  * @access  Public
//  */
// export const registerUser = asyncHandler(async (req, res) => {
//   const { name, email, password } = req.body;

//   // Simple server-side validation
//   if (!name || !email || !password) {
//     res.status(400);
//     throw new Error("Please fill in all required fields.");
//   }

//   // Check if user already exists
//   const userExists = await User.findOne({ email });

//   if (userExists) {
//     res.status(400);
//     throw new Error("User already exists");
//   }

//   // Create user
//   const user = await User.create({ name, email, password });

//   if (user) {
//     res.status(201).json({
//       _id: user._id,
//       name: user.name,
//       email: user.email,
//       token: user.generateAuthToken(), // Generate JWT on successful registration
//     });
//   } else {
//     res.status(400);
//     throw new Error("Invalid user data");
//   }
// });

// /**
//  * @desc    Authenticate user & get token
//  * @route   POST /api/auth/login
//  * @access  Public
//  */
// export const loginUser = asyncHandler(async (req, res) => {
//   const { email, password } = req.body;

//   const user = await User.findOne({ email });

//   // Check user and match password (using the method defined on the User model)
//   if (user && (await user.matchPassword(password))) {
//     res.json({
//       _id: user._id,
//       name: user.name,
//       email: user.email,
//       token: user.generateAuthToken(), // Generate JWT on successful login
//     });
//   } else {
//     res.status(401);
//     throw new Error("Invalid email or password");
//   }
// });

// /**
//  * @desc    Get user profile
//  * @route   GET /api/auth/profile
//  * @access  Private
//  */
// export const getUserProfile = asyncHandler(async (req, res) => {
//   // req.user is set by the protect middleware
//   res.json({
//     _id: req.user._id,
//     name: req.user.name,
//     email: req.user.email,
//     createdAt: req.user.createdAt,
//   });
// });

// /**
//  * @desc    Update user profile
//  * @route   PUT /api/auth/profile
//  * @access  Private
//  */
// export const updateUserProfile = asyncHandler(async (req, res) => {
//   const user = await User.findById(req.user._id);

//   if (user) {
//     user.name = req.body.name || user.name;
//     user.email = req.body.email || user.email;

//     if (req.body.password) {
//       user.password = req.body.password; // Pre-save hook will hash this
//     }

//     const updatedUser = await user.save();

//     res.json({
//       _id: updatedUser._id,
//       name: updatedUser.name,
//       email: updatedUser.email,
//       token: updatedUser.generateAuthToken(),
//     });
//   } else {
//     res.status(404);
//     throw new Error("User not found");
//   }
// });



import User from "../models/User.js";
import jwt from "jsonwebtoken";

// INLINE REPLACEMENT for express-async-handler to avoid dependency issues
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// Helper function to generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

// @desc    Register a new user
// @route   POST /api/auth/signup
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  // Simple server-side validation
  if (!name || !email || !password) {
    res.status(400).json({ message: "Please add all fields" });
    return;
  }

  // Check if user exists
  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400).json({ message: "User already exists" });
    return;
  }

  // Create user (password hashing is done via Mongoose middleware in User.js)
  const user = await User.create({
    name,
    email,
    password,
  });

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } else {
    res.status(400).json({ message: "Invalid user data" });
  }
});

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Check for user email
  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } else {
    res.status(401).json({ message: "Invalid email or password" });
  }
});

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private (Protected)
const getUserProfile = asyncHandler(async (req, res) => {
  // req.user is set by the protect middleware
  if (req.user) {
    res.json(req.user);
  } else {
    res.status(404).json({ message: "User not found" });
  }
});

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private (Protected)
const updateUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;

    if (req.body.password) {
      user.password = req.body.password;
    }

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      token: generateToken(updatedUser._id),
    });
  } else {
    res.status(404).json({ message: "User not found" });
  }
});

export { registerUser, loginUser, getUserProfile, updateUserProfile };
