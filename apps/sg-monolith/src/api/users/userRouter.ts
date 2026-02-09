import { OpenAPIRegistry } from "@asteasolutions/zod-to-openapi";
import express from "express";
import {
  userInsertSchema,
  users,
  userSelectSchema,
  userUpdateSchema,
} from "../../db/schemas/user.schema";
import { createApiResponse } from "../../api-docs/openAPIResponseBuilders";
import { z } from "zod";
import { userController } from "./userController";
import { db } from "../../db/db";

export const userRegistry = new OpenAPIRegistry();
export const usersRouter = express.Router();

userRegistry.register("UserSelect", userSelectSchema);
userRegistry.register("UserInsert", userInsertSchema);

userRegistry.registerPath({
  method: "get",
  path: "/users",
  tags: ["Users"],
  responses: createApiResponse(z.array(userSelectSchema), "Success"),
});

usersRouter.get("/", userController.getUsers);

userRegistry.registerPath({
  method: "get",
  path: "/users/{id}",
  tags: ["User"],
  request: { params: z.object({ id: z.number() }) },
  responses: createApiResponse(userSelectSchema, "Success"),
});
usersRouter.get("/:id", userController.getUser);

userRegistry.registerPath({
  method: "post",
  path: "/users",
  tags: ["UserInsert"],
  request: {
    body: {
      content: {
        "application/json": {
          schema: userInsertSchema,
        },
      },
    },
  },
  responses: createApiResponse(z.array(userSelectSchema), "Success"),
});
usersRouter.post("/", userController.create);

usersRouter.put("/", async (req, res) => {
  const parsedUser = userUpdateSchema.parse(req.body);
  try {
    const savedUser = await db.update(users).set(parsedUser).execute();
    res.status(200).json(savedUser);
  } catch (e) {
    console.error(e);
    res.status(500).send({ error: e });
  }
});

usersRouter.delete("/", async (req, res) => {
  const parsedUser = userUpdateSchema.parse(req.body);
  try {
    const savedUser = await db.update(users).set(parsedUser).execute();
    res.status(200).json(savedUser);
  } catch (e) {
    console.error(e);
    res.status(500).send({ error: e });
  }
});
