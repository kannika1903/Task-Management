import express from "express";
import { auth } from "../middleware/authMiddleware.js";
import { role } from "../middleware/roleMiddleware.js";
import { createTask, getTasks, updateTask, deleteTask } from "../controllers/taskController.js";

const router = express.Router();

router.post("/create", auth(), role(["MANAGER"]), createTask); // Only Manager
router.get("/all", auth(), getTasks);
router.put("/update/:taskId", auth(), updateTask);
router.delete("/delete/:taskId", auth(), role(["ADMIN", "MANAGER"]), deleteTask); // Admin & Manager

export default router;
