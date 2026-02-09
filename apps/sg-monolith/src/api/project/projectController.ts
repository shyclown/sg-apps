import { projectService } from "./projectService";
import { handleServiceResponse } from "../../common/utils/httpHandlers";
import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

class ProjectController {
  public getAll = async (_req: Request, res: Response) => {
    // validate

    const serviceResponse = await projectService.getAll();
    handleServiceResponse(serviceResponse, res);
  };

  public findOne = async (_req: Request, res: Response) => {
    if (!_req.params.id) {
    }

    const id = _req.params.id;

    const serviceResponse = await projectService.findOne(id);
    handleServiceResponse(serviceResponse, res);
  };

  public create = async (_req: Request, res: Response) => {
    const createdProject = await projectService.create(_req);
    handleServiceResponse(createdProject, res);
  };

  public update = async (_req: Request, res: Response) => {
    const updatedProject = await projectService.update(_req);
    handleServiceResponse(updatedProject, res);
  };

  public deleteOne = async (_req: Request, res: Response) => {
    const id = _req.params.id;
    const serviceResponse = await projectService.deleteOne(id);
    handleServiceResponse(serviceResponse, res);
  };
}

export const projectController = new ProjectController();
