import { ServiceResponse } from "../../common/models/serviceResponse";
import { StatusCodes } from "http-status-codes";
import { db } from "../../db/db";
import { eq } from "drizzle-orm";
import {
  userInsertSchema,
  users,
  userUpdateSchema,
} from "../../db/schemas/user.schema";
import { logger } from "../../server";
import { User } from "aws-sdk/clients/mq";
import bcrypt from "bcryptjs";

export class UserService {
  async findAll() {
    try {
      const users = await db.query.users.findMany({
        with: { items: true },
      });
      if (!users || users.length === 0) {
        return ServiceResponse.failure(
          "No Users found",
          null,
          StatusCodes.NOT_FOUND,
        );
      }
      return ServiceResponse.success("Users found", users);
    } catch (ex) {
      const errorMessage = `Error finding all users: $${(ex as Error).message}`;
      logger.error(errorMessage);
      return ServiceResponse.failure(
        "An error occurred while retrieving users.",
        null,
        StatusCodes.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async findOne(id: number) {
    try {
      const user = await db.query.users.findFirst({
        where: eq(users.id, id),
        with: { items: true },
      });
      if (!user) {
        return ServiceResponse.failure(
          "No User found",
          null,
          StatusCodes.NOT_FOUND,
        );
      }
      return ServiceResponse.success("Users found", users);
    } catch (ex) {
      const errorMessage = `Error finding all users: $${(ex as Error).message}`;
      logger.error(errorMessage);
      return ServiceResponse.failure(
        "An error occurred while retrieving users.",
        null,
        StatusCodes.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async create(user: unknown) {
    try {
      // @ts-ignore
      const parsedUser = userInsertSchema.parse(user);

      const hashedPassword = await bcrypt.hash(parsedUser.password, 10);

      const savedUser = await db
        .insert(users)
        .values({ ...parsedUser, password: hashedPassword })
        .execute();

      return ServiceResponse.success("User created", savedUser);
    } catch (ex) {
      const errorMessage = `Error creating user: $${(ex as Error).message}`;
      logger.error(errorMessage);
      return ServiceResponse.failure(
        "An error occurred while creating user.",
        null,
        StatusCodes.INTERNAL_SERVER_ERROR,
      );
    }
  }
  update(user: User) {}
  delete(userId: number) {}
}

export const userService = new UserService();
