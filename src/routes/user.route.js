import { Router } from "express";

import { deleteUser, getMe, updateUser } from "../controllers/user.controller.js";

const router = Router();

router.get("/me", getMe);
router.put("/me/:id", updateUser);
router.delete("/me/:id", deleteUser);

export default router;
