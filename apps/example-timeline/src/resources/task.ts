import { Project, Task, UnsavedTask } from "../features/projects/projectsSlice";

const projectsApi = "http://localhost:8000/api/projects";

export const createTaskRequest: (
  projectId: number,
  task: UnsavedTask,
) => Promise<Task> = async (projectId, task) => {
  const { item, ...taskData } = task;
  const res = await fetch(`${projectsApi}/${projectId}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      task: taskData,
      item,
    }),
  });
  return (await res.json()) as Task;
};

export const editTaskRequest: (
  projectId: number,
  task: UnsavedTask,
) => Promise<Task> = async (projectId, task) => {
  const { item, ...taskData } = task;
  const res = await fetch(`${projectsApi}/${projectId}/tasks`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      task: taskData,
      item,
    }),
  });
  return (await res.json()) as Task;
};

export const getTasksRequest: (projectId: number) => Promise<Task[]> = async (
  projectId,
) => {
  const res = await fetch(`${projectsApi}/${projectId}/tasks`, {
    method: "GET",
  });
  return (await res.json()) as Task[];
};
