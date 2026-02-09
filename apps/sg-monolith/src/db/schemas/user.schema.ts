import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";
import {
  createInsertSchema,
  createSelectSchema,
  createUpdateSchema,
} from "drizzle-zod";
import { InferSelectModel } from "drizzle-orm";
import { relations } from "drizzle-orm/relations";
import { ItemModel, items } from "./item.schema";
import { z } from "zod";
import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { num } from "envalid";
import { UserService } from "../../api/users/userService";

extendZodWithOpenApi(z);

export const users = sqliteTable("users", {
  id: int().primaryKey({ autoIncrement: true }),
  name: text().notNull(),
  email: text().notNull().unique(),
  password: text().notNull(),
  itemId: int().unique(),
});

export const UserSchema = z.object({
  id: z.number().int().optional(), // `optional` since autoIncrement will handle it
  name: z.string().min(1), // `notNull` implies a minimum length of 1
  email: z.string().email(), // `notNull` and email validation
  password: z.string().min(8),
  itemId: z.number().int().nullable(), // Unique but can be null
});

export const userInsertSchema = createInsertSchema(users);
export const userUpdateSchema = createUpdateSchema(users);
export const userSelectSchema = createSelectSchema(users);

export const usersRelations = relations(users, ({ many }) => ({
  items: many(items),
}));

type UserModel = InferSelectModel<typeof users>;
type UserWithItemsModel = UserModel & { items: ItemModel };
