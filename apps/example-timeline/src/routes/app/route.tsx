import { createFileRoute, redirect } from "@tanstack/react-router";

import { DefaultLayout } from "../../layouts/DefaultLayout/DefaultLayout";
import { store } from "../../store";

export const Route = createFileRoute("/app")({
  beforeLoad: () => {
    const state = store.getState();
    if (!state.auth.isAuthenticated) {
      throw redirect({ to: "/auth/signin" });
    }
  },
  component: AppLayoutComponent,
});

function AppLayoutComponent() {
  return <DefaultLayout />;
}
