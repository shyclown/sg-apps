import { blueGrey, yellow } from "@mui/material/colors";
import { createTheme } from "@mui/material";

export const materialTheme = createTheme({
  typography: {
    button: {
      textTransform: "none",
    },
    h1: {
      fontFamily: "'Source Serif 4', serif",
    },
    h2: {
      fontFamily: "'Source Serif 4', serif",
    },
    h3: {
      fontFamily: "'Source Serif 4', serif",
    },
    h4: {
      fontFamily: "'Source Serif 4', serif",
    },
    h5: {
      fontFamily: "'Source Serif 4', serif",
    },
    body1: {
      fontFamily: "'Source Sans 3', serif",
    },
    body2: {
      fontFamily: "'Source Sans 3', serif",
    },
  },
  spacing: 4,
  palette: {
    mode: "light",
    background: {
      default: blueGrey[50],
      paper: blueGrey[50],
    },
    primary: {
      main: blueGrey[700],
      light: blueGrey[300],
      dark: blueGrey[800],
      contrastText: "#FFF",
    },
    secondary: {
      main: yellow[700],
      light: yellow[300],
      dark: yellow[900],
      contrastText: "#FFF",
    },
    action: {
      hoverOpacity: 0.05,
    },
    contrastThreshold: 2.5,
  },
});
