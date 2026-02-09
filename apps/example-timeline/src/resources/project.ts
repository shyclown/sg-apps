import { Project, UnsavedProject } from "../features/projects/projectsSlice";

const projectsApi = "http://localhost:8000/api/projects";

export const getAllProjects: () => Promise<Project[]> = async () => {
  const res = await fetch(projectsApi, {
    method: "GET",
  });
  return (await res.json()) as Project[];
};

export const deleteProjectRequest: (
  id: number,
) => Promise<{ deleted: number }> = async (id) => {
  const res = await fetch(`${projectsApi}/${id}`, {
    method: "DELETE",
  });
  return (await res.json()) as { deleted: number };
};

export const createProjectRequest: (
  project: UnsavedProject,
) => Promise<Project> = async (project) => {
  const { item, ...projectData } = project;
  const res = await fetch(projectsApi, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      project: projectData,
      item: item,
    }),
  });
  return (await res.json()) as Project;
};

export const updateProjectRequest: (
  project: Project,
) => Promise<Project> = async (project) => {
  const { item, ...projectData } = project;
  const res = await fetch(`${projectsApi}/${projectData.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      project: projectData,
      item: item,
    }),
  });
  return (await res.json()) as Project;
};
