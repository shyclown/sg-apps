import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { TaskData } from "@shyclown/sg-gantt/types/timelineData.types";

export interface TasksState {
  tasks: TaskData[];
  selected?: TaskData;
  editing?: TaskData;
}

const getInitialTasks = (): TaskData[] => {
  const tasksJSON = localStorage.getItem("storage");
  return tasksJSON ? JSON.parse(tasksJSON) : [];
};

const initialState: TasksState = {
  tasks: getInitialTasks() as TaskData[],
  selected: undefined,
  editing: undefined,
};

export const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    create: (state, action: PayloadAction<TaskData>) => {
      state.tasks = [...state.tasks, action.payload];
      localStorage.setItem("storage", JSON.stringify(state.tasks));
    },
    remove: (state, action: PayloadAction<TaskData>) => {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload.id);
      localStorage.setItem("storage", JSON.stringify(state.tasks));
    },
    update: (state, action: PayloadAction<TaskData>) => {
      state.tasks = state.tasks.map((t) =>
        t.id === action.payload.id ? action.payload : t,
      );
      localStorage.setItem("storage", JSON.stringify(state.tasks));
    },
    selectTask: (state, action: PayloadAction<TaskData>) => {
      state.selected = action.payload;
    },
    unselectTask: (state) => {
      state.selected = undefined;
    },
    editTask: (state, action: PayloadAction<TaskData>) => {
      state.editing = action.payload
    },
    cancelEditTask: (state) => {
      state.editing = undefined;
    },
    setTaskStatus: (
      state,
      action: PayloadAction<{ state: string; id: string }>,
    ) => {
      console.log(state, action);
      state.tasks = state.tasks.map((t) => {
        t.id === action.payload.id && console.log(t);
        return t.id === action.payload.id
          ? {
              ...t,
              log: [
                ...(t.log || []),
                {
                  status: action.payload.state,
                  timestamp: new Date().getTime(),
                  userId: 1,
                },
              ],
            }
          : t;
      });
      state.selected = state.tasks.find((t) => t.id === action.payload.id);
      localStorage.setItem("storage", JSON.stringify(state.tasks));
    },
  },
});

// Action creators are generated for each case reducer function
export const { create, remove, update, editTask, cancelEditTask } = tasksSlice.actions;

export default tasksSlice.reducer;
