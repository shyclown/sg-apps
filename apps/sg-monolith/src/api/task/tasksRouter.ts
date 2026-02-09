import { projectController } from "../project/projectController";

import express from "express";

export const tasksRouter = express.Router();
tasksRouter.get("/", projectController.getAll);
