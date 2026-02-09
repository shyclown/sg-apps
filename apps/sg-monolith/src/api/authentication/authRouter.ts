import { OpenAPIRegistry } from "@asteasolutions/zod-to-openapi";
import express, { type Request, type Response } from "express";
import { createApiResponse } from "../../api-docs/openAPIResponseBuilders";
import { z } from "zod";
import { ServiceResponse } from "../../common/models/serviceResponse";
import { handleServiceResponse } from "../../common/utils/httpHandlers";

export const authRegistry = new OpenAPIRegistry();
export const authRouter = express.Router();

authRegistry.registerPath({
  method: "post",
  path: "/register",
  tags: ["Register"],
  responses: createApiResponse(z.null(), "Success"),
});

authRouter.post("/register", async (req: Request, res: Response) => {
  const serviceResponse = ServiceResponse.success("Register", null);
  handleServiceResponse(serviceResponse, res);
});

authRegistry.registerPath({
  method: "post",
  path: "/login",
  tags: ["Login"],
  responses: createApiResponse(z.null(), "Success"),
});

authRouter.post("/login", async (req: Request, res: Response) => {
  const serviceResponse = ServiceResponse.success("Login", null);
  handleServiceResponse(serviceResponse, res);
});

authRegistry.registerPath({
  method: "post",
  path: "/logout",
  tags: ["Logout"],
  responses: createApiResponse(z.null(), "Success"),
});

authRouter.post("/logout", async (req: Request, res: Response) => {
  const serviceResponse = ServiceResponse.success("Logout", null);
  handleServiceResponse(serviceResponse, res);
});
