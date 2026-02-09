import {
  Alert,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Grid,
  TextField,
} from "@mui/material";
import { useForm } from "@tanstack/react-form";
import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../../../features/auth/authSlice";

export const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const form = useForm({
    defaultValues: {
      username: "",
      password: "",
    },
    onSubmit: async ({ value }) => {
      if (value.username === "admin" && value.password === "admin") {
        dispatch(login({ username: value.username }));
        navigate({ to: "/app/projects" });
      } else {
        setError("Invalid username or password");
      }
    },
  });
  return (
    <Grid>
      <Card></Card>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
      >
        <Card>
          <CardHeader title={"Sign in"} />
          <CardContent>
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}
            <form.Field
              name={"username"}
              validators={{
                onChange: ({ value }) =>
                  !value ? "Username is required" : undefined,
              }}
              children={({ state, handleChange, handleBlur }) => {
                return (
                  <TextField
                    margin={"dense"}
                    fullWidth
                    size={"small"}
                    label="Username"
                    required={true}
                    onChange={(e) => {
                      setError(null);
                      handleChange(e.target.value);
                    }}
                    onBlur={handleBlur}
                    error={!!state.meta.errors.length}
                    helperText={state.meta.errors.join(", ")}
                  />
                );
              }}
            />
            <form.Field
              name={"password"}
              validators={{
                onChange: ({ value }) =>
                  !value ? "Password is required" : undefined,
              }}
              children={({ state, handleChange, handleBlur }) => {
                return (
                  <TextField
                    margin={"dense"}
                    fullWidth
                    size={"small"}
                    label="Password"
                    type="password"
                    required={true}
                    onChange={(e) => {
                      setError(null);
                      handleChange(e.target.value);
                    }}
                    onBlur={handleBlur}
                    error={!!state.meta.errors.length}
                    helperText={state.meta.errors.join(", ")}
                  />
                );
              }}
            />
          </CardContent>
          <CardActions>
            <Grid container justifyContent={"space-between"}>
              <Link to={"/auth/register"}>
                <Button type={"button"}>Register</Button>
              </Link>
              <Button variant={"contained"} type={"submit"}>
                Sign In
              </Button>
            </Grid>
          </CardActions>
        </Card>
      </form>
    </Grid>
  );
};
