import { Router } from "express";

import { authentication, refreshAuthentication } from "../middlewares/authentication.middleware.js";

import { register, login, logout } from "../controllers/auth.controller.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/refresh", refreshAuthentication);
router.get("/logout", authentication, logout);

export default router;
