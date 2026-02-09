import { useAppDispatch, useAppSelector } from "../../hooks/storeHooks";
import { Card, CardContent, TextField, Typography } from "@mui/material";
import { updateProject } from "../../features/projects/projectsSlice";

export const Project = () => {
  const project = useAppSelector((s) => s.projects.allProjects[0]);
  const dispatch = useAppDispatch();

  if (!project) {
    return (
      <Card>
        <CardContent>
          <Typography variant={"h5"}>Project</Typography>
          <Typography variant={"body2"}>No project loaded</Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent>
        <Typography variant={"h5"}>Project</Typography>
        <Typography variant={"body1"}>Main timeline of project:</Typography>
        <div style={{ display: "grid", flexDirection: "column", gap: "8px" }}>
          <TextField
            size={"small"}
            label={"Project title"}
            defaultValue={project.title}
            onChange={(e) =>
              e.target.value &&
              dispatch(
                updateProject({
                  ...project,
                  title: e.target.value,
                }),
              )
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
                new Date(project.startDate || Date.now())
                  ?.toISOString()
                  .split("T")[0]
              }
              onChange={(e) =>
                e.target.value &&
                dispatch(
                  updateProject({
                    ...project,
                    startDate: new Date(e.target.value).getTime(),
                  }),
                )
              }
            />

            <TextField
              fullWidth
              label={"End date"}
              InputLabelProps={{ shrink: true }}
              size={"small"}
              type="date"
              value={
                new Date(project.endDate || Date.now())
                  .toISOString()
                  .split("T")[0]
              }
              onChange={(e) =>
                e.target.value &&
                dispatch(
                  updateProject({
                    ...project,
                    endDate: new Date(e.target.value).getTime(),
                  }),
                )
              }
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
