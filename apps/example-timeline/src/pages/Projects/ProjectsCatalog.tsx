import {
  Button,
  Card,
  CardActions,
  CardContent,
  Grid,
  IconButton,
  Skeleton,
  Typography,
  Modal,
} from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../hooks/storeHooks";
import { Add, MoreHoriz } from "@mui/icons-material";
import {
  fetchAllProjects,
  Project,
} from "../../features/projects/projectsSlice";
import React, { useEffect, useState } from "react";
import { CreateProjectForm } from "./CreateProjectForm";
import { EditProjectForm } from "./EditProjectForm";
import { CreateTaskForm } from "../Tasks/CreateTaskForm";
import { Link } from "@tanstack/react-router";
import { ProjectCardSkeleton } from "./ProjectCardSkeleton";

export const ProjectsCatalog = () => {
  const projects = useAppSelector((s) => s.projects.allProjects);
  const dispatch = useAppDispatch();

  const [createProject, setCreateProject] = useState<boolean>(false);
  const [editProject, setEditProject] = useState<null | Project>(null);
  const [createTaskForProject, setCreateTaskForProject] =
    useState<null | Project>(null);

  const [loadingProjects, setLoadingProjects] = useState<boolean>(true);

  useEffect(() => {
    dispatch(fetchAllProjects()).then(() => setLoadingProjects(false));
  }, []);

  return (
    <Grid direction={"column"} spacing={2} columns={16} padding={2}>
      <Grid
        item
        direction={"row"}
        container
        justifyContent={"space-between"}
        padding={2}
      >
        <Typography variant="h5">Projects</Typography>
        <Button
          variant={"contained"}
          startIcon={<Add />}
          onClick={() => {
            setCreateProject(true);
          }}
        >
          Create
        </Button>
      </Grid>
      <Grid container spacing={4} columns={16}>
        {loadingProjects && <ProjectCardSkeleton />}
        {projects.map((project) => (
          <Grid item xs={8} sm={8} md={8} key={project.id}>
            <Card variant="outlined" raised>
              <CardContent>
                <Typography variant="caption">{project.item?.name}</Typography>
                <Typography variant="h5">{project.item?.title}</Typography>
                <Typography variant="body1" component="p">
                  {project.item?.description}
                </Typography>
              </CardContent>
              <CardActions>
                <Link to={"/app/projects/" + project.id}>
                  <Button>Open</Button>
                </Link>
              </CardActions>
            </Card>{" "}
          </Grid>
        ))}
      </Grid>
      <Modal open={createProject}>
        <>
          <Button onClick={() => setCreateProject(false)}>close</Button>
          <CreateProjectForm
            onSave={() => {
              setCreateProject(false);
            }}
          />
        </>
      </Modal>
      <Modal open={editProject !== null}>
        <>
          <Button onClick={() => setEditProject(null)}>close</Button>
          {editProject && (
            <EditProjectForm
              project={editProject}
              onSave={() => {
                setEditProject(null);
              }}
              onClose={() => setEditProject(null)}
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
    </Grid>
  );
};
