import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Grid,
  TextField,
} from "@mui/material";
import { useForm } from "@tanstack/react-form";
import { Link } from "@tanstack/react-router";
import { createUser } from "../../../resources/user";

export const Register = () => {
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    onSubmit: async ({ value }) => {
      // Do something with form data
      console.log(value);
      let createdUser = await createUser(value);
      console.log(createdUser);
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
          <CardHeader title={"Register"}>Create user</CardHeader>
          <CardContent>
            <form.Field
              name={"name"}
              validators={{
                onChange: ({ value }) =>
                  !value
                    ? "A first name is required"
                    : value.length < 3
                      ? "First name must be at least 3 characters"
                      : undefined,
                onChangeAsyncDebounceMs: 500,
                onChangeAsync: async ({ value }) => {
                  await new Promise((resolve) => setTimeout(resolve, 1000));
                  return (
                    value.includes("error") &&
                    'No "error" allowed in first name'
                  );
                },
              }}
              children={({ state, handleChange, handleBlur }) => {
                return (
                  <TextField
                    margin={"dense"}
                    fullWidth
                    size={"small"}
                    label="Name"
                    required={true}
                    onChange={(e) => handleChange(e.target.value)}
                    onBlur={handleBlur}
                    error={!!state.meta.errors.length}
                    helperText={state.meta.errors.join(", ")}
                  />
                );
              }}
            />
            <form.Field
              name={"email"}
              validators={{
                onChange: ({ value }) =>
                  !value
                    ? "Email is required"
                    : value.length < 3
                      ? "First name must be at least 3 characters"
                      : undefined,
                onChangeAsyncDebounceMs: 500,
                onChangeAsync: async ({ value }) => {
                  await new Promise((resolve) => setTimeout(resolve, 1000));
                  return (
                    value.includes("error") &&
                    'No "error" allowed in first name'
                  );
                },
              }}
              children={({ state, handleChange, handleBlur }) => {
                return (
                  <TextField
                    margin={"dense"}
                    fullWidth
                    size={"small"}
                    label="Email"
                    required={true}
                    onChange={(e) => handleChange(e.target.value)}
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
                onChangeAsyncDebounceMs: 500,
                onChangeAsync: async ({ value }) => {
                  await new Promise((resolve) => setTimeout(resolve, 1000));
                  return (
                    value.includes("error") &&
                    'No "error" allowed in first name'
                  );
                },
              }}
              children={({ state, handleChange, handleBlur }) => {
                return (
                  <TextField
                    margin={"dense"}
                    fullWidth
                    size={"small"}
                    label="Password"
                    required={true}
                    onChange={(e) => handleChange(e.target.value)}
                    onBlur={handleBlur}
                    error={!!state.meta.errors.length}
                    helperText={state.meta.errors.join(", ")}
                  />
                );
              }}
            />
            <form.Field
              name={"confirmPassword"}
              validators={{
                onChange: ({ value }) =>
                  !value
                    ? "Password is required"
                    : value.length < 3
                      ? "First name must be at least 3 characters"
                      : undefined,
                onChangeAsyncDebounceMs: 500,
                onChangeAsync: async ({ value }) => {
                  await new Promise((resolve) => setTimeout(resolve, 1000));
                  return (
                    value.includes("error") &&
                    'No "error" allowed in first name'
                  );
                },
              }}
              children={({ state, handleChange, handleBlur }) => {
                return (
                  <TextField
                    margin={"dense"}
                    fullWidth
                    size={"small"}
                    label="Confirm Password"
                    required={true}
                    onChange={(e) => handleChange(e.target.value)}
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
              <Link to={"/auth/signin"}>
                <Button type={"button"}>Sign In</Button>
              </Link>
              <Button variant={"contained"} type={"submit"}>
                Register
              </Button>
            </Grid>
          </CardActions>
        </Card>
      </form>
    </Grid>
  );
};
