import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import corsConfig from "./config/cors.config.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import { authentication } from "./middlewares/authentication.middleware.js";
import { ApiError } from "./util/response.util.js";

import authRoutes from "./routes/auth.route.js";
import userRoutes from "./routes/user.route.js";
import taskRoutes from "./routes/task.route.js";

const app = express();

app.use(cors(corsConfig));

app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ limit: "10kb", extended: true }));
app.use(cookieParser());

app.use("/auth", authRoutes);

app.use(authentication);

app.use("/user", userRoutes);
app.use("/task", taskRoutes);

app.use("/{*router}", (request, response, nextHandler) => {
   throw ApiError(404, "Route not found");
});

app.use(errorMiddleware);

export default app;
