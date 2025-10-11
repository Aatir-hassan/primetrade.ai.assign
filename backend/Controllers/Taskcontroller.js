// backend/controllers/taskController.js
// import asyncHandler from "express-async-handler";
// import Task from "../models/Task.js";

// /**
//  * @desc    Fetch all tasks for the logged in user, with optional search filter
//  * @route   GET /api/tasks
//  * @access  Private
//  */
// export const getTasks = asyncHandler(async (req, res) => {
//   const { search } = req.query;
//   const filter = { user: req.user._id };

//   if (search) {
//     // Basic search functionality on title and description
//     filter.$or = [
//       { title: { $regex: search, $options: "i" } },
//       { description: { $regex: search, $options: "i" } },
//     ];
//   }

//   const tasks = await Task.find(filter).sort({ createdAt: -1 });
//   res.json(tasks);
// });

// /**
//  * @desc    Create a new task
//  * @route   POST /api/tasks
//  * @access  Private
//  */
// export const createTask = asyncHandler(async (req, res) => {
//   const { title, description } = req.body;

//   if (!title) {
//     res.status(400);
//     throw new Error("Title is required to create a task");
//   }

//   const task = new Task({
//     title,
//     description,
//     user: req.user._id, // Set the task owner to the logged-in user
//   });

//   const createdTask = await task.save();
//   res.status(201).json(createdTask);
// });

// /**
//  * @desc    Update a task
//  * @route   PUT /api/tasks/:id
//  * @access  Private
//  */
// export const updateTask = asyncHandler(async (req, res) => {
//   const { title, description, completed } = req.body;

//   const task = await Task.findById(req.params.id);

//   if (task) {
//     // Check if the task belongs to the logged-in user
//     if (task.user.toString() !== req.user._id.toString()) {
//       res.status(401);
//       throw new Error("Not authorized to update this task");
//     }

//     // Apply updates
//     task.title = title || task.title;
//     task.description =
//       description === null ? "" : description || task.description;
//     // Only update completed status if it's explicitly provided
//     if (typeof completed !== "undefined") {
//       task.completed = completed;
//     }

//     const updatedTask = await task.save();
//     res.json(updatedTask);
//   } else {
//     res.status(404);
//     throw new Error("Task not found");
//   }
// });

// /**
//  * @desc    Delete a task
//  * @route   DELETE /api/tasks/:id
//  * @access  Private
//  */
// export const deleteTask = asyncHandler(async (req, res) => {
//   const task = await Task.findById(req.params.id);

//   if (task) {
//     // Check if the task belongs to the logged-in user
//     if (task.user.toString() !== req.user._id.toString()) {
//       res.status(401);
//       throw new Error("Not authorized to delete this task");
//     }

//     await task.deleteOne();
//     res.json({ message: "Task removed" });
//   } else {
//     res.status(404);
//     throw new Error("Task not found");
//   }
// });


import Task from "../models/Task.js";

// INLINE REPLACEMENT for express-async-handler to avoid dependency issues
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// @desc    Fetch all tasks for the logged in user, with search/filter
// @route   GET /api/tasks
// @access  Private
const getTasks = asyncHandler(async (req, res) => {
  const { search } = req.query;

  // Base query: only fetch tasks belonging to the authenticated user
  const query = { user: req.user._id };

  if (search) {
    // Add search functionality: search by title or description (case-insensitive)
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
    ];
  }

  // Find tasks based on the constructed query
  const tasks = await Task.find(query).sort({ createdAt: -1 }); // Sort newest first
  res.json(tasks);
});

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Private
const createTask = asyncHandler(async (req, res) => {
  const { title, description } = req.body;

  if (!title) {
    res.status(400).json({ message: "Task title is required" });
    return;
  }

  const newTask = new Task({
    title,
    description,
    user: req.user._id, // User ID attached by authMiddleware
  });

  const createdTask = await newTask.save();
  res.status(201).json(createdTask);
});

// @desc    Update a task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = asyncHandler(async (req, res) => {
  const { title, description, completed } = req.body;
  const task = await Task.findById(req.params.id);

  if (task) {
    // Security check: ensure the task belongs to the user
    if (task.user.toString() !== req.user._id.toString()) {
      res.status(401).json({ message: "Not authorized to update this task" });
      return;
    }

    // Basic validation
    if (!title || title.trim() === "") {
      res.status(400).json({ message: "Task title is required." });
      return;
    }

    task.title = title;
    task.description =
      description !== undefined ? description : task.description;
    task.completed = completed !== undefined ? completed : task.completed;

    const updatedTask = await task.save();
    res.json(updatedTask);
  } else {
    res.status(404).json({ message: "Task not found" });
  }
});

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (task) {
    // Security check: ensure the task belongs to the user
    if (task.user.toString() !== req.user._id.toString()) {
      res.status(401).json({ message: "Not authorized to delete this task" });
      return;
    }

    await Task.deleteOne({ _id: task._id });
    res.json({ message: "Task removed successfully" });
  } else {
    res.status(404).json({ message: "Task not found" });
  }
});

export { getTasks, createTask, updateTask, deleteTask };
