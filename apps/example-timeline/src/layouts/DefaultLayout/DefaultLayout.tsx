import { FC, PropsWithChildren, useState } from "react";
import styled from "styled-components";
import { Button, Dialog, Typography } from "@mui/material";

import { Form } from "../../ui/Form/Form";
import {
  LogoutTwoTone,
  PendingActionsTwoTone,
  TimelineTwoTone,
} from "@mui/icons-material";
import { Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useDispatch } from "react-redux";
import { logout } from "../../features/auth/authSlice";

export const DefaultLayout: FC<PropsWithChildren> = ({ children }) => {
  return (
    <LayoutGrid>
      <Header />
      <Outlet />
      <Footer />
    </LayoutGrid>
  );
};

const LayoutGrid = styled.div`
  display: grid;
  height: 100vh;
  grid-template-columns: 1fr;
  grid-template-rows: 64px auto 64px;
`;

const Header = () => {
  const [creatingTask, setCreatingTask] = useState<boolean>(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate({ to: "/auth/signin" });
  };

  return (
    <StyledHeader>
      <Typography variant={"h5"}>Haze Maze Ziro</Typography>
      <Link to={"/app/projects"}>
        <Button startIcon={<PendingActionsTwoTone />}>Projects</Button>
      </Link>
      <Link to={"/timeline"}>
        <Button startIcon={<TimelineTwoTone />} color={"secondary"}>
          Timeline
        </Button>
      </Link>
      <Button variant={"contained"} onClick={() => setCreatingTask(true)}>
        Create task
      </Button>
      <Button
        startIcon={<LogoutTwoTone />}
        onClick={handleLogout}
        sx={{ marginLeft: "auto" }}
      >
        Logout
      </Button>

      <Dialog open={creatingTask} onClose={() => setCreatingTask(false)}>
        <Form onClose={() => setCreatingTask(false)} />
      </Dialog>
    </StyledHeader>
  );
};

const StyledHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  max-height: 64px;
  padding: 16px;
  background-color: #2293d6;
  color: #000;
  min-height: 30px;
`;

const Footer = () => {
  return <StyledFooter>(c) Roman Moravcik 2024</StyledFooter>;
};

const StyledFooter = styled.div`
  max-height: 64px;
  padding: 16px;
  background-color: #7e7e7e;
  min-height: 30px;
`;
