import { Router } from "express";

import { createTask, deleteTask, getAllTasks, updateTask } from "../controllers/task.controller.js";

const router = Router();

router.get("/all", getAllTasks);
router.post("/new", createTask);
router.put("/update/:id", updateTask);
router.delete("/delete/:id", deleteTask);

export default router;
