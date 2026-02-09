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
  Project,
  UnsavedProject,
  updateProject,
} from "../../features/projects/projectsSlice";
import React, { FC, forwardRef, useState } from "react";

export const EditProjectForm: FC<{
  project: Project;
  onSave: () => void;
  onClose: () => void;
}> = ({ project, onSave, onClose }) => {
  const dispatch = useAppDispatch();

  const [newProject, setNewProject] = useState<Project>(project);

  return (
    <Card style={{ width: "60%", margin: "2rem auto" }}>
      <CardContent>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <div>
            <Typography variant={"h5"}>Project</Typography>
            <Typography variant={"body1"}>Main timeline of project:</Typography>
          </div>
          <Button onClick={() => onClose()}>close</Button>
        </div>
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
            dispatch(updateProject(newProject))
              .unwrap()
              .then(
                () => {
                  onSave?.();
                },
                () => {
                  console.log("failed");
                },
              );
          }}
        >
          Save Changes
        </Button>
      </CardActions>
    </Card>
  );
};
