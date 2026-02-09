// projects.tsx
import { createFileRoute } from "@tanstack/react-router";
import { ProjectsCatalog } from "../../../pages/Projects/ProjectsCatalog";

export const Route = createFileRoute("/app/projects/")({
  component: ProjectsComponent,
});

function ProjectsComponent() {
  return <ProjectsCatalog />;
}
