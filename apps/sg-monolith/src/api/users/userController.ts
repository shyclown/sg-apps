import { Request, Response } from "express";
import { handleServiceResponse } from "../../common/utils/httpHandlers";
import { userService } from "./userService";

class UserController {
  public getUsers = async (_req: Request, res: Response) => {
    const serviceResponse = await userService.findAll();
    handleServiceResponse(serviceResponse, res);
  };
  public getUser = async (req: Request, res: Response) => {
    const id = Number.parseInt(req.params.id as string, 10);
    const serviceResponse = await userService.findOne(id);
    handleServiceResponse(serviceResponse, res);
  };

  public create = async (req: Request, res: Response) => {
    const newUser = await userService.create(req.body);
    handleServiceResponse(newUser, res);
  };
}

export const userController = new UserController();
