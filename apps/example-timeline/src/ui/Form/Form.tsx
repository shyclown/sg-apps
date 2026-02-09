import { FC } from "react";
import { TaskData } from "@shyclown/sg-gantt/types/timelineData.types";
import { useAppDispatch, useAppSelector } from "../../hooks/storeHooks";
import { tasksSlice } from "../../features/tasks/tasksSlice";
import {
  Card,
  CardActions,
  Button,
  TextField,
  Select,
  MenuItem,
  Typography,
  CardContent,
  Box,
  FormControl,
  InputLabel,
  Grid,
  List,
  ListItem,
} from "@mui/material";
import { DateTime } from "luxon";
import { Menu } from "@mui/base";
import {
  Create,
  NewReleases,
  NewReleasesRounded,
  NewReleasesTwoTone,
  Newspaper,
  NextPlan,
} from "@mui/icons-material";

enum Task {
  TITLE = "title",
  START_DATE = "startDate",
  END_DATE = "endDate",
  DURATION = "duration",
  PARENTS = "parents",
}

export const Form: FC<{ className?: string; onClose?: () => void }> = ({
  className,
  onClose,
}) => {
  const dispatch = useAppDispatch();
  const selected = useAppSelector((state) => state.tasks.selected);

  const tasks = useAppSelector((state) => state.tasks.tasks);

  const last = selected?.log && selected.log[selected.log.length - 1];

  return (
    <Box
      component="form"
      noValidate
      autoComplete="off"
      key={selected?.id}
      className={className}
      name="task"
      target=""
      onSubmit={(e) => {
        e.preventDefault();

        const data = new FormData(e.target as HTMLFormElement);
        const obj = {} as TaskData;
        [...data].forEach(([key, value]) => {
          if (key === Task.TITLE) obj[key] = value.toString();
          if (key === Task.START_DATE) obj[key] = value && value.toString();
          if (key === Task.END_DATE) obj[key] = value && value.toString();
          if (key === Task.DURATION)
            obj[key] = (value && parseInt(value.toString())) || undefined;
          if (key === Task.PARENTS)
            obj[key] = [{ id: value?.toString(), type: "FF" }] || undefined;
        });
        if (!selected) {
          obj.id = new Date().getTime().toString(10);
          dispatch(tasksSlice.actions.create(obj));
        } else {
          obj.id = selected.id;
          dispatch(tasksSlice.actions.update(obj));
          dispatch(tasksSlice.actions.unselectTask());
        }
      }}
    >
      <Card>
        <CardContent>
          <NewReleasesTwoTone />
          <Typography gutterBottom variant="h5" component="div">
            {selected?.id ? "Edit task" : "Create task"}
          </Typography>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <TextField
              fullWidth
              label="Title"
              size={"small"}
              name={Task.TITLE}
              defaultValue={selected?.title}
            />
            <div style={{ display: "flex", gap: "8px" }}>
              <TextField
                InputLabelProps={{ shrink: true }}
                label={"Start date"}
                size={"small"}
                name={Task.START_DATE}
                type="datetime-local"
                defaultValue={selected?.startDate}
              />
              <TextField
                InputLabelProps={{ shrink: true }}
                label={"End date"}
                size={"small"}
                name={Task.END_DATE}
                type="datetime-local"
                defaultValue={selected?.endDate}
              />
            </div>

            <TextField
              label={"Duration"}
              size={"small"}
              name={Task.DURATION}
              type="number"
              defaultValue={selected?.duration}
            />

            <FormControl>
              <InputLabel id="demo-simple-select-label">Parent</InputLabel>
              <Select
                labelId={"demo-simple-select-label"}
                defaultValue={selected?.parents?.[0]?.id || null}
                fullWidth
                label={"Parent"}
                size={"small"}
                name={Task.PARENTS}
              >
                {tasks.map((task) => (
                  <MenuItem value={task.id}>{task.title}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </div>
          <div>
            <List style={{ margin: "8px 0" }}>
              {selected?.log?.map((log, i) => {
                return (
                  <ListItem key={i}>
                    {log.status} -
                    {DateTime.fromMillis(log.timestamp).toFormat(
                      "d.M.y H:mm.s",
                    )}
                  </ListItem>
                );
              }) || null}
            </List>
          </div>
        </CardContent>
        <CardActions>
          {onClose && (
            <Button size={"small"} type="button" onClick={onClose}>
              Cancel
            </Button>
          )}
          <Button size={"small"} type="button" onClick={() => dispatch(tasksSlice.actions.cancelEditTask())}>
            Cancel
          </Button>
          <Button variant={"contained"} size={"small"} type="submit">
            {selected?.id ? "Update task" : "Create task"}
          </Button>
        </CardActions>
      </Card>
    </Box>
  );
};
