import express from "express";
import { auth } from "../middleware/authMiddleware.js";
import { role } from "../middleware/roleMiddleware.js";
import { getUsers } from "../controllers/userController.js";

const router = express.Router();

router.get("/alluser", auth(), role(["ADMIN"]), getUsers); // Only Admin

export default router;
