import { useAppDispatch } from "../../hooks/storeHooks";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  TextField,
  Typography,
} from "@mui/material";
import { Task, UnsavedTask } from "../../features/projects/projectsSlice";
import { FC, forwardRef, useState } from "react";
import { createTask, editTask } from "../../features/projects/tasksSlice";

const defaultNewTask: UnsavedTask = {
  projectId: 1,
  item: {
    title: "New task",
    name: "new-task-1",
    description: "Add description for task.",
  },
};

export const CreateTaskForm: FC<{
  task?: Task;
  projectId: number;
  onSave: () => void;
}> = ({ task, projectId, onSave }) => {
  const dispatch = useAppDispatch();

  const [newTask, setNewTask] = useState<UnsavedTask>({
    projectId,
    item: {
      name: task?.item.name || defaultNewTask.item.name,
      title: task?.item.title || defaultNewTask.item.title,
      description: task?.item.description || defaultNewTask.item.description,
    },
  });

  return (
    <Card>
      <CardContent>
        <Typography variant={"h5"}>Project</Typography>
        <Typography variant={"body1"}>Main timeline of project:</Typography>
        <div style={{ display: "grid", flexDirection: "column", gap: "8px" }}>
          <TextField
            size={"small"}
            label={"Task title"}
            defaultValue={newTask.item.title}
            onChange={(e) =>
              e.target.value &&
              setNewTask({
                ...newTask,
                item: {
                  ...newTask.item,
                  title: e.target.value,
                },
              })
            }
          />
          <TextField
            size={"small"}
            label={"Task name"}
            defaultValue={newTask.item.name}
            onChange={(e) =>
              e.target.value &&
              setNewTask({
                ...newTask,
                item: {
                  ...newTask.item,
                  name: e.target.value,
                },
              })
            }
          />
        </div>
      </CardContent>
      <CardActions>
        <Button
          onClick={() => {
            !task
              ? dispatch(createTask({ projectId: projectId, task: newTask }))
                  .unwrap()
                  .then((success) => {
                    console.log(success);
                    onSave?.();
                  })
              : dispatch(editTask({ projectId: projectId, task: newTask }))
                  .unwrap()
                  .then((success) => {
                    console.log(success);
                    onSave?.();
                  });
          }}
        >
          Save
        </Button>
      </CardActions>
    </Card>
  );
};
