import { aliasedTable, InferSelectModel, sql } from "drizzle-orm";
import { text, int, sqliteTable } from "drizzle-orm/sqlite-core";
import { relations } from "drizzle-orm/relations";
import {
  createSelectSchema,
  createInsertSchema,
  createUpdateSchema,
} from "drizzle-zod";
import { ItemModel, items } from "./item.schema";
import { ProjectModel, projects } from "./project.schema";

export const tasks = sqliteTable("tasks", {
  id: int().primaryKey({ autoIncrement: true }),
  projectId: int().notNull(),
  // Polymorphic
  itemType: text().notNull().default("task"),
});

export const taskInsertSchema = createInsertSchema(tasks);
export const taskUpdateSchema = createUpdateSchema(tasks);
export const taskSelectSchema = createSelectSchema(tasks);

export const taskRelations = relations(tasks, ({ one }) => ({
  item: one(items, {
    fields: [tasks.id, tasks.itemType],
    references: [items.entityId, items.entityType],
  }),
  project: one(projects, {
    fields: [tasks.projectId],
    references: [projects.id],
  }),
}));

export type TaskModel = InferSelectModel<typeof tasks>;
export type TaskWithRelationsModel = TaskModel & {
  project?: ProjectModel;
  item?: ItemModel;
};
