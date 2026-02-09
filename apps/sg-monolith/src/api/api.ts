import express from "express";

import { usersRouter } from "./users/userRouter";
import { healthCheckRouter } from "./healthCheck/healthCheckRouter";
import { projectsRouter } from "./project/projectRouter";

export const router = express.Router();

router.use("/projects", projectsRouter);
router.use("/users", usersRouter);
router.use("/health-check", healthCheckRouter);
