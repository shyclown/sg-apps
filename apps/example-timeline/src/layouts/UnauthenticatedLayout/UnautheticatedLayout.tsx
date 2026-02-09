import { FC, PropsWithChildren, useState } from "react";
import styled from "styled-components";
import { Typography } from "@mui/material";

import { Outlet } from "@tanstack/react-router";

export const UnauthenticatedLayout: FC<PropsWithChildren> = ({ children }) => {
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
  return (
    <StyledHeader>
      <Typography variant={"h5"}>Maze</Typography>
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
