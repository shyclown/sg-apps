// timeline.tsx
import { createFileRoute } from "@tanstack/react-router";

import App from "../App";

export const Route = createFileRoute("/timeline")({
  component: TimelineComponent,
});

function TimelineComponent() {
  return <App />;
}
