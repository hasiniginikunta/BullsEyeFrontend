import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ThemeProvider, CssBaseline } from "@mui/material";
import pastelTheme from "./theme";
import { BrowserRouter } from "react-router-dom"; // Add this import

ReactDOM.createRoot(document.getElementById("root")).render(
  <ThemeProvider theme={pastelTheme}>
    <CssBaseline />
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </ThemeProvider>
);