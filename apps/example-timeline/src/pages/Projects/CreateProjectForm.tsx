import { useAppDispatch } from "../../hooks/storeHooks";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  TextField,
  Typography,
} from "@mui/material";
import {
  createProject,
  UnsavedProject,
} from "../../features/projects/projectsSlice";
import { forwardRef, useState } from "react";

const defaultNewProject: UnsavedProject = {
  itemType: "project",
  startDate: null,
  endDate: null,
  item: {
    title: "New Project",
    name: "new-project",
    description: "Add description for project.",
  },
};

export const CreateProjectForm = forwardRef(
  (props: { onSave: () => void }, ref) => {
    const dispatch = useAppDispatch();

    const [newProject, setNewProject] =
      useState<UnsavedProject>(defaultNewProject);

    return (
      <Card>
        <CardContent>
          <Typography variant={"h5"}>Project</Typography>
          <Typography variant={"body1"}>Main timeline of project:</Typography>
          <div style={{ display: "grid", flexDirection: "column", gap: "8px" }}>
            <TextField
              size={"small"}
              label={"Project title"}
              defaultValue={newProject.item.title}
              onChange={(e) =>
                e.target.value &&
                setNewProject({
                  ...newProject,
                  item: {
                    ...newProject.item,
                    title: e.target.value,
                  },
                })
              }
            />
            <TextField
              size={"small"}
              label={"Project name"}
              defaultValue={newProject.item.name}
              onChange={(e) =>
                e.target.value &&
                setNewProject({
                  ...newProject,
                  item: {
                    ...newProject.item,
                    name: e.target.value,
                  },
                })
              }
            />
            <div style={{ display: "flex", gap: "8px" }}>
              <TextField
                fullWidth
                label={"Start date"}
                InputLabelProps={{ shrink: true }}
                size={"small"}
                type="date"
                defaultValue={
                  new Date(newProject.startDate || Date.now())
                    ?.toISOString()
                    .split("T")[0]
                }
                onChange={(e) =>
                  e.target.value &&
                  setNewProject({
                    ...newProject,
                    startDate: new Date(e.target.value).getTime(),
                  })
                }
              />

              <TextField
                fullWidth
                label={"End date"}
                InputLabelProps={{ shrink: true }}
                size={"small"}
                type="date"
                value={
                  new Date(newProject.endDate || Date.now())
                    .toISOString()
                    .split("T")[0]
                }
                onChange={(e) =>
                  e.target.value &&
                  setNewProject({
                    ...newProject,
                    endDate: new Date(e.target.value).getTime(),
                  })
                }
              />
            </div>
          </div>
        </CardContent>
        <CardActions>
          <Button
            onClick={() => {
              dispatch(createProject(newProject)).then(() => {
                props.onSave();
              });
            }}
          >
            Save
          </Button>
        </CardActions>
      </Card>
    );
  },
);
