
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
