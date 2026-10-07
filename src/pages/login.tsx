import { Box, Button, Typography } from "@mui/material";
import { FormProvider, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import TextFieldElement from "../shared/text-field-element";
import login from "../service/auth/login";
import { ROUTES } from "../config";

const Login = () => {
  const navigate = useNavigate();
  const methods = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { handleSubmit } = methods;

  const submit = handleSubmit(async (data) => {
    try {
      await login(data);
      navigate(ROUTES.HOME, { replace: true });
    } catch {
      // stay on login; error is logged in login()
    }
  });

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <Typography align="center" variant="h4" sx={{ marginBottom: 2 }}>
          Login to your account 🚀
        </Typography>
        <FormProvider {...methods}>
          <Box
            component="form"
            noValidate
            autoComplete="off"
            sx={{
              width: 400,
              backgroundColor: "white",
              margin: "auto",
              padding: 2,
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
            onSubmit={submit}
          >
            <TextFieldElement
              name="email"
              label="Email"
              type="email"
              placeholder="Enter your email"
            />
            <TextFieldElement
              name="password"
              label="Password"
              type="password"
              placeholder="Enter your password"
            />
            <Button type="submit" variant="contained" color="primary" fullWidth>
              Login
            </Button>
          </Box>
        </FormProvider>
      </Box>
    </Box>
  );
};

export default Login;
