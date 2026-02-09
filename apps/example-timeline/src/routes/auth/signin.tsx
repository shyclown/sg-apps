import { createFileRoute } from "@tanstack/react-router";
import { Grid } from "@mui/material";
import { Login } from "../../pages/Authentication/Register/Login";

export const Route = createFileRoute("/auth/signin")({
  component: SignInComponent,
});

function SignInComponent() {
  return (
    <Grid container width={"300px"} justifySelf={"center"} marginTop={"16px"}>
      <Login />
    </Grid>
  );
}
