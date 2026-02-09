import { projectsRepository } from "../../repository/projects.repository";
import { ServiceResponse } from "../../common/models/serviceResponse";
import { StatusCodes } from "http-status-codes";
import { logger } from "../../server";
import { Project } from "aws-sdk/clients/kendra";
import {
  projectInsertSchema,
  projectSelectSchema,
  projectUpdateSchema,
} from "../../db/schemas/project.schema";

class ProjectService {
  async getAll() {
    try {
      const projects = await projectsRepository.getAll();
      if (!projects) {
        return ServiceResponse.failure(
          "No Projects found",
          null,
          StatusCodes.NOT_FOUND,
        );
      }
      return ServiceResponse.success("Projects found", projects);
    } catch (ex) {
      const errorMessage = `Error finding all projects: $${(ex as Error).message}`;
      logger.error(errorMessage);
      return ServiceResponse.failure(
        "An error occurred while retrieving projects.",
        null,
        StatusCodes.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async findOne(id: string) {
    try {
      const project = await projectsRepository.get(parseInt(id));

      if (!project) {
        return ServiceResponse.failure(
          "No project found!",
          null,
          StatusCodes.NOT_FOUND,
        );
      }
      return ServiceResponse.success("Project found", project);
    } catch (ex) {
      const errorMessage = `Error finding project by id: $${(ex as Error).message}`;
      logger.error(errorMessage);
      return ServiceResponse.failure(
        "An error occurred while retrieving project.",
        null,
        StatusCodes.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async create(req: unknown) {
    try {
      const savedId = await projectsRepository.insert(req);
      const createdProject = await projectsRepository.get(savedId);
      return ServiceResponse.success("Project created!", createdProject);
    } catch (ex) {
      const errorMessage = `Error creating project: ${ex}`;
      logger.error(errorMessage);
      return ServiceResponse.failure(
        "An error occurred while creating project.",
        null,
        StatusCodes.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async update(req: unknown) {
    try {
      const savedProjectId = await projectsRepository.update(req);
      const project = await projectsRepository.get(savedProjectId);
      return ServiceResponse.success(
        "Updated project!",
        project,
        StatusCodes.OK,
      );
    } catch (ex) {
      const errorMessage = `Error updating project: ${ex}`;
      logger.error(errorMessage);
      return ServiceResponse.failure(
        "An error occurred while updating project.",
        null,
        StatusCodes.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async deleteOne(id: string) {
    try {
      const project = await projectsRepository.deleteById(parseInt(id));

      if (!project) {
        return ServiceResponse.failure(
          "No project found!",
          null,
          StatusCodes.NOT_FOUND,
        );
      }
      return ServiceResponse.success("Project found", project);
    } catch (ex) {
      const errorMessage = `Error finding project by id: $${(ex as Error).message}`;
      logger.error(errorMessage);
      return ServiceResponse.failure(
        "An error occurred while retrieving project.",
        null,
        StatusCodes.INTERNAL_SERVER_ERROR,
      );
    }
  }
}

export const projectService = new ProjectService();
