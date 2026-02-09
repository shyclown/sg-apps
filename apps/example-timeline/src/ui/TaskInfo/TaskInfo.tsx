import { useAppDispatch, useAppSelector } from "../../hooks/storeHooks";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  Grid,
  Typography,
} from "@mui/material";
import {editTask, tasksSlice} from "../../features/tasks/tasksSlice";
import styled from "styled-components";
import {Edit, PlayArrow, Stop} from "@mui/icons-material";

export const TaskInfo = () => {
  const dispatch = useAppDispatch();

  const task = useAppSelector((s) => s.tasks.tasks);
  const selected = useAppSelector((s) => s.tasks.selected);
  const last = selected?.log && selected.log[selected.log.length - 1];

  return selected ? (
    <Card>

      <CardContent>
        <TitleRow>
        <Typography variant={"h5"}>Task Info</Typography>
        <Button
            size={"small"}
            startIcon={<Edit/>}
            onClick={() => {
              dispatch(
                  tasksSlice.actions.editTask(selected)
              );
            }}
        >
          Edit
        </Button>
        </TitleRow>
        <DataRow>
          <Typography variant="body2" color="textSecondary">
            Title
          </Typography>
          <Typography variant="body2">{selected.title}</Typography>
        </DataRow>
        <DataRow>
          <Typography variant="body2" color="textSecondary">
            Start date
          </Typography>
          <Typography variant="body2">{selected.startDate}</Typography>
        </DataRow>
        <DataRow>
          <Typography variant="body2" color="textSecondary">
            End date
          </Typography>
          <Typography variant="body2">{selected.endDate}</Typography>
        </DataRow>
        <DataRow>
          <Typography variant="body2" color="textSecondary">
            Duration
          </Typography>
          <Typography variant="body2">{selected.duration}</Typography>
        </DataRow>
      </CardContent>
      <CardActions>
        <ActionRow>
          {selected && last?.status !== "done" && (
            <Grid container gap={1}>
              {last?.status !== "start" && (
                <Button
                  size={"small"}
                  type="button"

                  variant={"contained"}
                  startIcon={<PlayArrow/>}
                  onClick={() =>
                    dispatch(
                      tasksSlice.actions.setTaskStatus({
                        state: "start",
                        id: selected.id,
                      }),
                    )
                  }
                >
                  {"Start"}
                </Button>
              )}
              {last?.status === "start" && (
                <Button
                  size={"small"}
                  type="button"
                  color={"error"}
                  variant={"contained"}
                  startIcon={<Stop/>}
                  onClick={() =>
                    dispatch(
                      tasksSlice.actions.setTaskStatus({
                        state: "stop",
                        id: selected.id,
                      }),
                    )
                  }
                >
                  {"Stop"}
                </Button>
              )}

              <Button
                size={"small"}
                type="button"
                color={"success"}
                variant={"contained"}

                onClick={() =>
                  dispatch(
                    tasksSlice.actions.setTaskStatus({
                      state: "done",
                      id: selected.id,
                    }),
                  )
                }
              >
                {"Done"}
              </Button>
            </Grid>
          )}
        </ActionRow>
      </CardActions>
    </Card>
  ) : (
    <Card>
      <CardContent>Nothing selected</CardContent>
    </Card>
  );
};

const DataRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 3fr;
`;

const ActionRow = styled.div`
  //display: grid;
  //grid-template-columns: auto;
  //grid-template-rows: auto;
  //grid-gap: 8px;
`;

const TitleRow = styled.div`
  display: flex;
  justify-content: space-between;
  //grid-template-columns: auto;
  //grid-template-rows: auto;
  //grid-gap: 8px;
`;

