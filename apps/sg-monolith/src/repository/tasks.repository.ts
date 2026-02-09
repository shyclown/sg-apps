import { db } from "../db/db";
import { eq } from "drizzle-orm";
import {
  taskInsertSchema,
  tasks,
  taskUpdateSchema,
} from "../db/schemas/task.schema";
import { projects } from "../db/schemas/project.schema";
import {
  itemInsertSchema,
  items,
  itemToItem,
  itemUpdateSchema,
} from "../db/schemas/item.schema";
import { v7 as uuidv7 } from "uuid";

export const tasksRepository = {
  get: async (taskId: number) => {
    return await db.transaction(async (tx) => {
      try {
        return await tx.query.tasks.findFirst({
          where: eq(tasks.id, taskId),
          with: { item: true },
        });
      } catch (e) {
        tx.rollback();
        throw new Error("Failed to get project!");
      }
    });
  },
  insert: async (projectId: number, req: any): Promise<number> => {
    return await db.transaction(async (tx) => {
      if (!projectId) {
        throw new Error("Project id is required");
      }

      const project = await tx.query.projects.findFirst({
        where: eq(projects.id, projectId),
        with: { item: true },
      });

      if (!project) {
        throw new Error("No project with id found");
      }

      const parsedTask = taskInsertSchema.parse(req.body.task);
      const savedTask = await tx.insert(tasks).values(parsedTask).execute();
      // TODO: fix issues with id, saving task fails
      const parsedItem = itemInsertSchema.parse({
        ...req.body.item,
        name: uuidv7(),
        createdAt: new Date().getTime(),
        createdBy: 1,
        ownedBy: 1,
        entityId: Number(savedTask.lastInsertRowid),
        entityType: "task",
      });
      const savedItem = await tx.insert(items).values(parsedItem).execute();

      if (!savedItem.lastInsertRowid) {
        throw new Error("No item id!");
      }

      const savedItemId: number = Number(savedItem.lastInsertRowid);

      // Create relation
      await tx.insert(itemToItem).values({
        idParent: project.item.id,
        idChild: savedItemId,
        itemChildType: "task",
        itemParentType: "project",
      });

      // create relation to project
      return Number(savedTask.lastInsertRowid);
    });
  },
  update: async (projectId: number, req: any): Promise<number> => {
    return await db.transaction(async (tx) => {
      if (!projectId) {
        throw new Error("Project id is required");
      }

      const project = await tx.query.projects.findFirst({
        where: eq(projects.id, projectId),
        with: { item: true },
      });

      if (!project) {
        throw new Error("No project with id found");
      }

      const parsedTask = taskUpdateSchema.parse(req.body.task);

      const savedTask = await tx.update(tasks).set(parsedTask).execute();

      const parsedItem = itemUpdateSchema.parse({
        ...req.body.item,
        updatedAt: new Date().getTime(),
      });

      if (!parsedItem.id) {
        throw new Error("No task item id found");
      }

      const savedItem = await tx
        .update(items)
        .set(parsedItem)
        .where(eq(items.id, parsedItem.id))
        .execute();

      if (!savedItem.lastInsertRowid) {
        throw new Error("No item id!");
      }

      const savedItemId: number = Number(savedItem.lastInsertRowid);

      // Create relation
      await tx.insert(itemToItem).values({
        idParent: project.item.id,
        idChild: savedItemId,
        itemChildType: "task",
        itemParentType: "project",
      });

      // create relation to project
      return Number(savedTask.lastInsertRowid);
    });
  },
};
