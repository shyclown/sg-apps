import express from "express";
import { projectsRepository } from "../../repository/projects.repository";
import { projectController } from "./projectController";
import { tasksRepository } from "../../repository/tasks.repository";
import { validateRequest } from "../../common/utils/httpHandlers";
import { z } from "zod";
import {
  projectInsertSchema,
  projectUpdateSchema,
} from "../../db/schemas/project.schema";
import {
  itemInsertSchema,
  itemUpdateSchema,
} from "../../db/schemas/item.schema";

export const projectsRouter = express.Router();

projectsRouter.post(
  "/",
  validateRequest(
    z.object({
      body: z.object({ project: projectInsertSchema, item: itemInsertSchema }),
      params: z.object({ id: z.string() }),
    }),
  ),
  projectController.create,
);

projectsRouter.put(
  "/:id",
  validateRequest(
    z.object({
      body: z.object({ project: projectUpdateSchema, item: itemUpdateSchema }),
      params: z.object({ id: z.string() }),
    }),
  ),
  projectController.update,
);

projectsRouter.get("/", projectController.getAll);
projectsRouter.get(
  "/:id",
  validateRequest(z.object({ params: z.object({ id: z.string() }) })),
  projectController.findOne,
);
projectsRouter.delete(
  "/:id",
  validateRequest(z.object({ params: z.object({ id: z.string() }) })),
  projectController.deleteOne,
);

projectsRouter.post(
  "/:projectId/tasks",
  validateRequest(z.object({ params: z.object({ projectId: z.string() }) })),
  async (req, res) => {
    const { projectId } = req.params;
    try {
      const taskId = await tasksRepository.insert(parseInt(projectId), req);
      const result = await tasksRepository.get(taskId);
      res.status(200).json(result);
    } catch (e) {
      console.error(e);
      res.status(400).send({ error: e });
    }
  },
);

projectsRouter.put(
  "/:projectId/tasks",
  validateRequest(z.object({ params: z.object({ projectId: z.string() }) })),
  async (req, res) => {
    const { projectId } = req.params;
    try {
      const taskId = await tasksRepository.insert(parseInt(projectId), req);
      const result = await tasksRepository.get(taskId);
      res.status(200).json(result);
    } catch (e) {
      console.error(e);
      res.status(400).send({ error: e });
    }
  },
);

projectsRouter.get(
  "/:projectId/tasks",
  validateRequest(z.object({ params: z.object({ projectId: z.string() }) })),
  async (req, res) => {
    const { projectId } = req.params;
    try {
      const result = await projectsRepository.getTasks(parseInt(projectId));
      res.status(200).send(result);
    } catch (e) {
      console.error(e);
      res.status(400).send({ error: e });
    }
  },
);
