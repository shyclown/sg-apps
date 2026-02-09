import { createFileRoute } from "@tanstack/react-router";
import { UnauthenticatedLayout } from "../../layouts/UnauthenticatedLayout/UnautheticatedLayout";

export const Route = createFileRoute("/auth")({
  component: AuthLayoutComponent,
});

function AuthLayoutComponent() {
  return <UnauthenticatedLayout />;
}
