import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Box,
} from "@mui/material";
import { motion } from "framer-motion";

const API = import.meta.env.VITE_API_URL || "http://localhost:5002";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!email.trim()) {
      setError("Please enter your email");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`${API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name || "User", email }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Login failed");
      } else {
        localStorage.setItem("userId", data.user.id);
        localStorage.setItem("userName", data.user.name || "User");
        localStorage.setItem("userEmail", data.user.email);
        navigate("/dashboard");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Network error, please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #FDEFFB, #E0F7FA, #FFF6B7)",
        backgroundSize: "200% 200%",
        animation: "gradientMove 6s ease infinite",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ width: "100%", maxWidth: 420 }}
      >
        <Paper
          elevation={5}
          sx={{
            p: 4,
            borderRadius: "20px",
            background: "rgba(255, 255, 255, 0.8)",
            backdropFilter: "blur(10px)",
            boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
          }}
        >
          <Typography
            variant="h4"
            align="center"
            sx={{
              fontWeight: "bold",
              background: "linear-gradient(90deg, #A3C9F9, #E7C6FF)",
              backgroundClip: "text",
              textFillColor: "transparent",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            ✨ Welcome Back!
          </Typography>

          <Typography align="center" sx={{ color: "#666", mt: 1 }}>
            Login to <b>BullsEye</b> and analyze your portfolio.
          </Typography>

          <Box component="form" onSubmit={handleLogin} sx={{ mt: 3 }}>
            <TextField
              label="Name"
              fullWidth
              margin="normal"
              value={name}
              onChange={(e) => setName(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                  "& fieldset": { borderColor: "#d0d0d0" },
                  "&:hover fieldset": { borderColor: "#B8E0D2" },
                },
              }}
            />

            <TextField
              label="Email"
              type="email"
              fullWidth
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                  "& fieldset": { borderColor: "#d0d0d0" },
                  "&:hover fieldset": { borderColor: "#A3C9F9" },
                },
              }}
            />

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button
                type="submit"
                fullWidth
                disabled={loading}
                sx={{
                  mt: 3,
                  py: 1.2,
                  fontWeight: "bold",
                  borderRadius: "12px",
                  background: "linear-gradient(90deg, #A3C9F9, #E7C6FF)",
                  color: "#fff",
                  transition: "0.4s",
                  "&:hover": {
                    background: "linear-gradient(90deg, #E7C6FF, #A3C9F9)",
                    transform: "scale(1.05)",
                  },
                }}
              >
                {loading ? "Logging in..." : "Login"}
              </Button>
            </motion.div>

            {error && (
              <Typography color="error" align="center" sx={{ mt: 2 }}>
                {error}
              </Typography>
            )}

            <Typography align="center" sx={{ mt: 3 }}>
              Don’t have an account?{" "}
              <Link
                to="/signup"
                style={{
                  textDecoration: "none",
                  color: "#7A73E7",
                  fontWeight: "bold",
                }}
              >
                Sign Up
              </Link>
            </Typography>
          </Box>
        </Paper>
      </motion.div>

      {/* ✨ Background gradient animation */}
      <style>
        {`
          @keyframes gradientMove {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>
    </Box>
  );
}

export default Login;
