// import express from "express";
// import Task from "../models/Task.js";
// import protect from "../middleware/authMiddleware.js";

// const router = express.Router();

// // Create Task
// router.post("/", protect, async (req, res) => {
//   try {
//     const task = await Task.create({ ...req.body, user: req.user._id });
//     res.json(task);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// // Get All Tasks
// router.get("/", protect, async (req, res) => {
//   const tasks = await Task.find({ user: req.user._id });
//   res.json(tasks);
// });

// // Update Task
// router.put("/:id", protect, async (req, res) => {
//   try {
//     const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
//       new: true,
//     });
//     res.json(task);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// // Delete Task
// router.delete("/:id", protect, async (req, res) => {
//   try {
//     await Task.findByIdAndDelete(req.params.id);
//     res.json({ message: "Task deleted" });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// export default router;



// backend/routes/taskRoutes.js
import express from "express";
import { getTasks, createTask, updateTask, deleteTask } from "../controllers/taskController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// All task routes are protected and require a JWT token via the 'protect' middleware
router.route("/")
    .get(protect, getTasks)  // GET /api/tasks
    .post(protect, createTask); // POST /api/tasks

router.route("/:id")
    .put(protect, updateTask)   // PUT /api/tasks/:id
    .delete(protect, deleteTask); // DELETE /api/tasks/:id

export default router;
