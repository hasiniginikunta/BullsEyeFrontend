// src/theme.js
import { createTheme } from "@mui/material/styles";

const pastelTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#A3CEF1" },     // Soft blue
    secondary: { main: "#F7C59F" },   // Soft peach
    background: { default: "#FDFDFD", paper: "#FFF7F0" }, // Creamy background
    success: { main: "#B8E986" },     // Pastel green
    error: { main: "#FF9AA2" },       // Pastel red
  },
  typography: {
    fontFamily: "'Poppins', sans-serif",
    h6: { fontWeight: 600 },
  },
  shape: { borderRadius: 12 },
});

export default pastelTheme;
