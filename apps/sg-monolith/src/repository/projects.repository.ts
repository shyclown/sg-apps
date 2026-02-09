import {
  itemInsertSchema,
  items,
  itemToItem,
  itemUpdateSchema,
  projectInsertSchema,
  projects,
  projectUpdateSchema,
  tasks,
} from "../db/schemas/schema";
import { db } from "../db/db";
import { aliasedTable, and, eq } from "drizzle-orm";
import { logger } from "../server";

export const projectsRepository = {
  insert: async (req: any): Promise<number> => {
    return await db.transaction(async (tx) => {
      try {
        const parsedProject = projectInsertSchema.parse(req.body.project);
        const savedProject = await tx
          .insert(projects)
          .values(parsedProject)
          .execute();
        const parsedItem = itemInsertSchema.parse({
          ...req.body.item,
          createdAt: new Date().getTime(),
          createdBy: 1,
          ownedBy: 1,
          entityId: Number(savedProject.lastInsertRowid),
          entityType: "project",
        });
        await tx.insert(items).values(parsedItem).execute();
        return Number(savedProject.lastInsertRowid);
      } catch (e) {
        logger.error((e as { message: string }).message);
        throw new Error("Failed to save project!");
      }
    });
  },
  update: async (req: any): Promise<number> => {
    return await db.transaction(async (tx) => {
      try {
        const parsedProject = projectUpdateSchema.parse(req.body.project);
        if (!parsedProject.id) throw new Error("Missing project id");

        await tx
          .update(projects)
          .set(parsedProject)
          .where(eq(projects.id, parsedProject.id))
          .execute();

        const parsedItem = itemUpdateSchema.parse({
          ...req.body.item,
          updatedAt: new Date().getTime(),
        });
        await tx
          .update(items)
          .set(parsedItem)
          .where(
            and(
              eq(items.entityId, parsedProject.id),
              eq(items.entityType, "project"),
            ),
          )
          .execute();
        return Number(parsedProject.id);
      } catch (e) {
        console.error(e);
        throw new Error("Failed to update project!");
      }
    });
  },
  get: async (projectId: number) => {
    return await db.transaction(async (tx) => {
      try {
        return await tx.query.projects.findFirst({
          where: eq(projects.id, projectId),
          with: { item: true },
        });
      } catch (e) {
        tx.rollback();
        throw new Error("Failed to get project!");
      }
    });
  },
  getAll: async () => {
    return await db.transaction(async (tx) => {
      try {
        return await tx.query.projects.findMany({ with: { item: true } });
      } catch (e) {
        console.log(e);
        tx.rollback();
        throw new Error("Failed to get project!");
      }
    });
  },

  getTasks: async (id: number) => {
    try {
      return db.query.tasks.findMany({
        where: eq(tasks.projectId, id),
        with: { item: true },
      });
    } catch (e) {
      console.error(e);
    }
  },

  // This is access to tasks through items relation
  getTasksForProjectId: async (id: number) => {
    return await db.transaction(async (tx) => {
      try {
        const childrenItems = aliasedTable(items, "childrenItems");
        return await tx
          .select({
            id: tasks.id,
            item: { ...childrenItems },
          })
          .from(items)
          .leftJoin(
            itemToItem,
            and(
              eq(items.id, itemToItem.idParent),
              eq(items.entityType, itemToItem.itemParentType),
            ),
          )
          .leftJoin(
            childrenItems,
            and(
              eq(itemToItem.idChild, childrenItems.id),
              eq(itemToItem.itemChildType, "task"),
            ),
          )
          .leftJoin(tasks, and(eq(tasks.id, childrenItems.entityId)))
          .where(
            and(
              eq(items.entityId, id),
              eq(itemToItem.idParent, items.id),
              eq(itemToItem.itemParentType, "project"),
            ),
          );
      } catch (e) {
        console.error(e);
      }
    });
  },

  deleteById: async (id: number) => {
    return await db.transaction(async (tx) => {
      try {
        await tx.delete(projects).where(eq(projects.id, id));

        const item = await tx.query.items.findFirst({
          where: and(eq(items.entityId, id), eq(items.entityType, "project")),
        });
        if (item) {
          console.log("Delete item for project:", item.id);
          await tx.delete(items).where(eq(items.id, item.id));
        }
        return id;
      } catch (e) {
        throw new Error("Failed to delete project!");
      }
    });
  },
};
