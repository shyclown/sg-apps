import { createFileRoute } from "@tanstack/react-router";
import { ProjectView } from "../../../pages/Projects/ProjectView";

export const Route = createFileRoute("/app/projects/$projectId")({
  component: SingleProjectComponent,
});

function SingleProjectComponent() {
  const { projectId } = Route.useParams();
  return <ProjectView projectId={projectId} />;
}
