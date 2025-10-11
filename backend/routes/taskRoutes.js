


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
