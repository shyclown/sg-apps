import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  deleteProjectRequest,
  getAllProjects,
  createProjectRequest,
  updateProjectRequest,
} from "../../resources/project";

export type Project = {
  id: number;
  startDate: number | null;
  endDate: number | null;
  itemType: "project";
  item: Item;
};

export type UnsavedTask = {
  projectId: number;
  item: UnsavedItem;
};

export type Task = {
  id: number;
  projectId: number;
  itemType: "task";
  item: Item;
};

export type UnsavedProject = {
  startDate: number | null;
  endDate: number | null;
  itemType: "project";
  item: UnsavedItem;
};

export type Item = {
  id: number;
  name: string;
  title: string;
  description: string | null;
  created_by: number;
  ownedBy: number;
  created_at: number;
  edited_at: number | null;
  deleted_at: number | null;
  entity_id: number;
};

export type UnsavedItem = {
  name: string;
  title: string;
  description: string;
};

export const fetchAllProjects = createAsyncThunk(
  "projects/fetchAllProjects",
  async () => await getAllProjects(),
);

export const createProject = createAsyncThunk(
  "projects/createProject",
  async (project: UnsavedProject) => await createProjectRequest(project),
);

export const updateProject = createAsyncThunk(
  "projects/updateProject",
  async (project: Project) => {
    try {
      return await updateProjectRequest(project);
    } catch (e) {
      console.error("request", e);
    }
  },
);

export const deleteProject = createAsyncThunk(
  "projects/deleteProject",
  async (id: number) => await deleteProjectRequest(id),
);

export interface ProjectState {
  allProjects: Project[];
  loading: "idle" | "pending" | "succeeded" | "failed";
}

const initialState: ProjectState = {
  allProjects: [],
  loading: "pending",
};

export const projectsSlice = createSlice({
  name: "project",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchAllProjects.fulfilled, (state, action) => {
      state.allProjects = action.payload;
    });
    builder.addCase(deleteProject.fulfilled, (state, action) => {
      state.allProjects = state.allProjects.filter(
        (project) => project.id !== action.payload.deleted,
      );
    });
    builder.addCase(createProject.fulfilled, (state, action) => {
      // Add project to top
      state.allProjects = [action.payload, ...state.allProjects];
    });
    builder.addCase(updateProject.fulfilled, (state, action) => {
      // Add project to top
      state.allProjects = state.allProjects.map((project) => {
        if (project.id === action.payload?.id) {
          return { ...project, ...action.payload };
        } else {
          return project;
        }
      });
    });
  },
});

// Action creators are generated for each case reducer function
export const {} = projectsSlice.actions;

export default projectsSlice.reducer;
