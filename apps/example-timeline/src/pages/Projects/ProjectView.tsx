import { useAppDispatch, useAppSelector } from "../../hooks/storeHooks";
import {
  Button,
  Grid,
  Modal,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import React, { FC, useEffect, useState } from "react";
import { getTasks } from "../../features/projects/tasksSlice";
import { Add, ArrowBack, Delete, Edit } from "@mui/icons-material";
import { Link } from "@tanstack/react-router";
import { EditProjectForm } from "./EditProjectForm";
import {
  deleteProject,
  fetchAllProjects,
  Project,
  Task,
} from "../../features/projects/projectsSlice";
import { CreateTaskForm } from "../Tasks/CreateTaskForm";

export const ProjectView: FC<{ projectId: string }> = ({ projectId }) => {
  const dispatch = useAppDispatch();

  const [editProject, setEditProject] = useState<null | Project>(null);

  const [editTask, setEditTask] = useState<null | Task>(null);

  const [createTaskForProject, setCreateTaskForProject] =
    useState<null | Project>(null);

  const project = useAppSelector((projects) =>
    projects.projects.allProjects.find((p) => p.id.toString() === projectId),
  );

  const tasks = useAppSelector(
    (projects) =>
      projects.tasks.tasksByProject[projectId?.toString() || "9999"],
  );

  useEffect(() => {
    !project && dispatch(fetchAllProjects());
    projectId && dispatch(getTasks(parseInt(projectId, 10)));
  }, []);

  return project ? (
    <div>
      <Grid container padding={1}>
        <Grid item xs={12}>
          <Link to={`/app/projects`}>
            <Button startIcon={<ArrowBack />}>Projects</Button>
          </Link>
        </Grid>
      </Grid>
      <Grid container margin={8} marginTop={1}>
        <Grid item xs={12}>
          <Typography variant={"h2"}>{project.item.title}</Typography>{" "}
          <Typography variant={"caption"}>{project.item.name}</Typography>{" "}
          <Typography variant={"body1"}>{project.item.description}</Typography>{" "}
        </Grid>
      </Grid>
      <Grid container padding={1} direction={"row"} justifyContent={"flex-end"}>
        <Grid item xs={3}>
          <Button
            startIcon={<Delete />}
            size="small"
            onClick={() => {
              dispatch(deleteProject(project.id));
            }}
            color="warning"
          >
            Delete
          </Button>
        </Grid>
        <Grid item xs={3}>
          <Button
            startIcon={<Edit />}
            size="small"
            onClick={() => {
              setEditProject(project);
            }}
          >
            Edit Project
          </Button>
        </Grid>
        <Grid item xs={3}>
          <Button
            startIcon={<Add />}
            size="small"
            variant="contained"
            onClick={() => {
              setCreateTaskForProject(project);
            }}
          >
            Create task
          </Button>
        </Grid>
      </Grid>
      <TableContainer component={Paper}>
        <Table
          sx={{ minWidth: "100%" }}
          size="small"
          aria-label="a dense table"
        >
          <TableHead>
            <TableRow>
              <TableCell>Nr.</TableCell>
              <TableCell>Title</TableCell>
              <TableCell>Description</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tasks?.map((task, i) => (
              <TableRow
                key={task.item.id}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {i + 1}
                </TableCell>
                <TableCell component="th" scope="row">
                  {task.item.title}
                </TableCell>
                <TableCell component="th" scope="row">
                  {task.item.description}
                </TableCell>
                <TableCell align={"right"} component="th" scope="row">
                  <Button
                    color={"primary"}
                    variant={"text"}
                    size={"small"}
                    onClick={() => {
                      setEditTask(task);
                    }}
                  >
                    Edit
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Modal open={editProject !== null}>
        <>
          {editProject && (
            <EditProjectForm
              project={editProject}
              onSave={() => {
                setEditProject(null);
              }}
              onClose={() => {
                setEditProject(null);
              }}
            />
          )}
        </>
      </Modal>
      <Modal open={createTaskForProject !== null}>
        <>
          <Button onClick={() => setCreateTaskForProject(null)}>close</Button>
          {createTaskForProject && (
            <CreateTaskForm
              projectId={createTaskForProject.id}
              onSave={() => {
                setCreateTaskForProject(null);
              }}
            />
          )}
        </>
      </Modal>
      <Modal open={editTask !== null}>
        <>
          <Button onClick={() => setEditTask(null)}>close</Button>
          {editTask && projectId && (
            <CreateTaskForm
              task={editTask}
              projectId={parseInt(projectId)}
              onSave={() => {
                setEditTask(null);
              }}
            />
          )}
        </>
      </Modal>
    </div>
  ) : null;
};
