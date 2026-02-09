import { int, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";
import {
  createInsertSchema,
  createSelectSchema,
  createUpdateSchema,
} from "drizzle-zod";
import { InferSelectModel } from "drizzle-orm";
import { relations } from "drizzle-orm/relations";
import { ProjectModel, projects } from "./project.schema";
import { TaskModel, tasks } from "./task.schema";
import { users } from "./user.schema";

export const items = sqliteTable(
  "items",
  {
    id: int().primaryKey({ autoIncrement: true }),

    // universal searchable fields
    name: text().notNull().unique(),
    title: text().notNull(),
    description: text().notNull(),

    // time fields
    createdAt: int().notNull(),
    editedAt: int(),
    deletedAt: int(),

    // ownership
    ownedBy: int().notNull(),
    createdBy: int().notNull(),

    entityId: int().notNull(),
    entityType: text({ enum: ["project", "task"] }).notNull(),
  },
  (table) => ({
    uniqueIdAndType: uniqueIndex("unique_entityId_entityType").on(
      table.entityId,
      table.entityType,
    ),
  }),
);

export const itemInsertSchema = createInsertSchema(items).omit({
  id: true,
  editedAt: true,
  deletedAt: true,
});

export const itemUpdateSchema = createUpdateSchema(items)
  .omit({
    createdAt: true,
    ownedBy: true,
    createdBy: true,
    entityId: true,
    entityType: true,
  })
  .required({ id: true, editedAt: true });

export const itemSelectSchema = createSelectSchema(items);

export type ItemModel = InferSelectModel<typeof items>;

export const itemsRelations = relations(items, ({ one, many }) => ({
  project: one(projects, {
    fields: [items.entityId, items.entityType],
    references: [projects.id, projects.itemType],
    relationName: "itemProject",
  }),
  task: one(tasks, {
    fields: [items.entityId, items.entityType],
    references: [tasks.id, tasks.itemType],
    relationName: "itemTask",
  }),
  user: one(users, {
    fields: [items.ownedBy],
    references: [users.id],
    relationName: "itemUser",
  }),
  children: many(itemToItem, {
    relationName: "itemChild", // Explicit reference to child relation
  }),
  parent: many(itemToItem, {
    relationName: "itemParent", // Explicit reference to child relation
  }),
}));

export type ItemWithRelationsModel = ItemModel & {
  project?: ProjectModel;
  task?: TaskModel;
  children?: ItemModel;
};

export const itemToItem = sqliteTable("itemToItem", {
  idParent: int(),
  idChild: int(),

  itemParentType: text().notNull(),
  itemChildType: text().notNull(),
});

export const itemToItemRelations = relations(itemToItem, ({ one }) => ({
  parentItem: one(items, {
    fields: [itemToItem.idParent, itemToItem.itemParentType],
    references: [items.id, items.entityType],
    relationName: "itemParent",
  }),
  childItem: one(items, {
    fields: [itemToItem.idChild, itemToItem.itemChildType],
    references: [items.id, items.entityType],
    relationName: "itemChild",
  }),
}));
