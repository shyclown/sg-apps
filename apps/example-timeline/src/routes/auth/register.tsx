import { createFileRoute } from "@tanstack/react-router";
import { Grid } from "@mui/material";
import { Register } from "../../pages/Authentication/Register/Register";

export const Route = createFileRoute("/auth/register")({
  component: SignInComponent,
});

function SignInComponent() {
  return (
    <Grid container width={"300px"} justifySelf={"center"} marginTop={"16px"}>
      <Register />
    </Grid>
  );
}
