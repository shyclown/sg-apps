import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { InferSelectModel } from "drizzle-orm";
import {
  createInsertSchema,
  createSelectSchema,
  createUpdateSchema,
} from "drizzle-zod";
import { relations } from "drizzle-orm/relations";
import { items } from "./item.schema";
import { tasks } from "./task.schema";
import { z } from "zod";

export const projects = sqliteTable("projects", {
  id: int().primaryKey({ autoIncrement: true }),
  startDate: int(),
  endDate: int(),
  // Polymorphic
  itemType: text().notNull().default("project"),
});

export type ProjectModel = InferSelectModel<typeof projects>;

export const projectInsertSchema = createInsertSchema(projects, {
  startDate: (schema) => schema.int().optional().nullable(),
  endDate: (schema) => schema.int().optional().nullable(),
  itemType: z.literal("project").optional(),
});
export const projectUpdateSchema = createUpdateSchema(projects, {
  startDate: (schema) => schema.int().optional().nullable(),
  endDate: (schema) => schema.int().optional().nullable(),
});
export const projectSelectSchema = createSelectSchema(projects, {
  startDate: (schema) => schema.int().nullable(),
  endDate: (schema) => schema.int().nullable(),
  itemType: z.literal("project").readonly(),
});

export const projectRelations = relations(projects, ({ one, many }) => ({
  tasks: many(tasks),
  item: one(items, {
    relationName: "itemRelation",
    fields: [projects.id, projects.itemType],
    references: [items.entityId, items.entityType],
  }),
}));
