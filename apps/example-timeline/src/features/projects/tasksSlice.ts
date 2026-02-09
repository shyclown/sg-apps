import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { Task, UnsavedTask } from "./projectsSlice";
import {
  createTaskRequest,
  editTaskRequest,
  getTasksRequest,
} from "../../resources/task";

export const createTask = createAsyncThunk(
  "tasks/createTask",
  async (data: { projectId: number; task: UnsavedTask }) => {
    return await createTaskRequest(data.projectId, data.task);
  },
);

export const editTask = createAsyncThunk(
  "tasks/editTask",
  async (data: { projectId: number; task: UnsavedTask }) => {
    return await editTaskRequest(data.projectId, data.task);
  },
);

export const getTasks = createAsyncThunk(
  "tasks/getTasks",
  async (projectId: number) => {
    return await getTasksRequest(projectId);
  },
);

export interface TasksState {
  tasksByProject: { [key: string]: Task[] };
  loading: "idle" | "pending" | "succeeded" | "failed";
}

const initialState: TasksState = {
  tasksByProject: {},
  loading: "idle",
};

export const tasksSlice = createSlice({
  name: "task",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(createTask.fulfilled, (state, action) => {
      // Add project to top
      const task = action.payload;
      console.log("task: ", task);
      const projectId = task.projectId.toString();
      state.tasksByProject = {
        ...state.tasksByProject,
        [projectId]: [task, ...state.tasksByProject[projectId]],
      };
    });
    builder.addCase(editTask.fulfilled, (state, action) => {
      // Add project to top
      const task = action.payload;
      console.log("update task: ", task);
      const projectId = task.projectId.toString();
      state.tasksByProject = {
        ...state.tasksByProject,
        [projectId]: state.tasksByProject[projectId].map((t) =>
          t.id === task.id ? task : t,
        ),
      };
    });
    builder
      .addCase(getTasks.pending, (state, action) => {})
      .addCase(getTasks.fulfilled, (state, action) => {
        // Add project to top
        const tasks = action.payload;

        console.log("response", tasks);

        const projectId = tasks[0]?.projectId.toString();
        state.tasksByProject = {
          ...state.tasksByProject,
          [projectId]: tasks,
        };
      })
      .addCase(getTasks.rejected, (state, action) => {
        state.loading = "idle";
        console.log("Error fetching tasks:", action.error); // Log error
      });
  },
});

// Action creators are generated for each case reducer function
export const {} = tasksSlice.actions;

export default tasksSlice.reducer;
