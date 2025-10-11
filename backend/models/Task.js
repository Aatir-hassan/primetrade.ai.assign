// import mongoose from "mongoose";

// const taskSchema = new mongoose.Schema(
//   {
//     title: { type: String, required: true },
//     description: { type: String },
//     user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Task", taskSchema);


// backend/models/User.js
// import mongoose from "mongoose";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";

// const userSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: true,
//       trim: true,
//     },
//     email: {
//       type: String,
//       required: true,
//       unique: true,
//       trim: true,
//       lowercase: true,
//     },
//     password: {
//       type: String,
//       required: true,
//       minlength: 6,
//     },
//   },
//   { timestamps: true }
// );

// // Method to generate JWT token
// userSchema.methods.generateAuthToken = function () {
//   // JWT_SECRET and JWT_EXPIRE should be set in backend/.env
//   return jwt.sign({ id: this._id }, process.env.JWT_SECRET, {
//     expiresIn: process.env.JWT_EXPIRE || "30d",
//   });
// };

// // Method to compare entered password with hashed password
// userSchema.methods.matchPassword = async function (enteredPassword) {
//   // 'this.password' refers to the hashed password from the database
//   return await bcrypt.compare(enteredPassword, this.password);
// };

// // Pre-save middleware to hash the password before saving
// userSchema.pre("save", async function (next) {
//   if (!this.isModified("password")) {
//     return next();
//   }

//   try {
//     const salt = await bcrypt.genSalt(10);
//     this.password = await bcrypt.hash(this.password, salt);
//     next();
//   } catch (error) {
//     next(error);
//   }
// });

// export default mongoose.model("User", userSchema);


import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    completed: {
      type: Boolean,
      default: false,
    },
    // CRITICAL FIX: Use mongoose.Schema.Types.ObjectId directly.
    // Do NOT import the User model here to prevent circular dependency.
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Correctly references the 'User' collection/model
      required: true,
    },
  },
  { timestamps: true }
);

// We check if the model already exists in Mongoose's cache before compiling.
// This prevents the OverwriteModelError, especially when working with multiple files
// that may indirectly load each other.
const Task = mongoose.models.Task || mongoose.model("Task", taskSchema);

export default Task;
