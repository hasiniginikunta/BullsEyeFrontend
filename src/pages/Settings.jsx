import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import {
  Typography,
  Box,
  Paper,
  Divider,
  TextField,
  Button,
  Tabs,
  Tab,
  Switch,
  FormControlLabel,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
} from "@mui/material";
import { motion } from "framer-motion";

export default function Settings() {
  const [tab, setTab] = useState(0);
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({});
  const [preferences, setPreferences] = useState({
    darkMode: false,
    currency: "INR",
  });

  useEffect(() => {
    // 1. Load User Data
    const storedUser = localStorage.getItem("loggedInUser");
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        setUser(parsed);
        setForm(parsed);
      } catch (e) {
        console.error("Failed to parse loggedInUser from localStorage:", e);
        // Handle case where localStorage item is not valid JSON
      }
    }

    // 2. Load Preferences
    const storedPrefs = localStorage.getItem("preferences");
    if (storedPrefs) {
      try {
        setPreferences(JSON.parse(storedPrefs));
      } catch (e) {
        console.error("Failed to parse preferences from localStorage:", e);
      }
    }
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSaveProfile = () => {
    localStorage.setItem("loggedInUser", JSON.stringify(form));
    setUser(form);
    alert("Profile updated successfully!");
  };

  const handlePrefChange = (key, value) => {
    const updated = { ...preferences, [key]: value };
    setPreferences(updated);
    localStorage.setItem("preferences", JSON.stringify(updated));
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    // Optionally remove userId and preferences if they're tied to the session
    localStorage.removeItem("userId"); 
    localStorage.removeItem("preferences"); 
    window.location.href = "/login";
  };

  return (
    <DashboardLayout>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Typography
          variant="h4"
          gutterBottom
          sx={{
            fontWeight: 700,
            textAlign: "center",
            background: "linear-gradient(90deg, #A3C9F9, #ff6088ff, #9500ffff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          ⚙️ Settings
        </Typography>

        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Paper
            elevation={4}
            sx={{
              p: 4,
              mt: 3,
              borderRadius: 4,
              background: "linear-gradient(135deg, #ffe7e7ff, #d9f2ffff)",
              boxShadow:
                "0 4px 10px rgba(163, 201, 249, 0.3), 0 2px 5px rgba(255, 214, 224, 0.3)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              "&:hover": {
                transform: "translateY(-3px)",
                boxShadow:
                  "0 6px 14px rgba(163, 201, 249, 0.4), 0 3px 8px rgba(255, 214, 224, 0.4)",
              },
            }}
          >
            <Tabs
              value={tab}
              onChange={(e, newVal) => setTab(newVal)}
              textColor="primary"
              indicatorColor="secondary"
              variant="fullWidth"
              sx={{
                borderRadius: "12px",
                "& .MuiTab-root": {
                  textTransform: "none",
                  fontWeight: 600,
                  color: "#555",
                },
                "& .Mui-selected": {
                  color: "#000000ff",
                },
              }}
            >
              <Tab label="Profile" />
              <Tab label="Preferences" />
              <Tab label="Security" />
            </Tabs>

            <Divider sx={{ my: 2 }} />

            {/* Profile Tab - FIX APPLIED HERE: Removed the '&& user' check */}
            {tab === 0 && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <Typography variant="h6" gutterBottom color="text.secondary">
                  Profile Information
                </Typography>

                <TextField
                  label="Full Name"
                  name="name"
                  fullWidth
                  margin="normal"
                  value={form.name || ""}
                  onChange={handleChange}
                />
                <TextField
                  label="Email"
                  name="email"
                  fullWidth
                  margin="normal"
                  value={form.email || ""}
                  onChange={handleChange}
                />
                <TextField
                  label="Phone Number"
                  name="phone"
                  fullWidth
                  margin="normal"
                  value={form.phone || ""}
                  onChange={handleChange}
                />
                <TextField
                  label="Date of Birth"
                  type="date"
                  name="dob"
                  fullWidth
                  margin="normal"
                  InputLabelProps={{ shrink: true }}
                  value={form.dob || ""}
                  onChange={handleChange}
                />
                <Button
                  variant="contained"
                  sx={{
                    mt: 3,
                    background: "linear-gradient(90deg, #A3C9F9, #E7C6FF)",
                    color: "#1d1d1dff",
                    borderRadius: 2,
                    px: 3,
                    "&:hover": {
                      background: "linear-gradient(90deg, #94BFF7, #DABEFF)",
                    },
                  }}
                  onClick={handleSaveProfile}
                >
                  Save Changes
                </Button>
              </motion.div>
            )}

            {/* Preferences Tab */}
            {tab === 1 && (
              <motion.div
                key="prefs"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <Typography variant="h6" gutterBottom color="text.secondary">
                  User Preferences
                </Typography>
                <FormControlLabel
                  control={
                    <Switch
                      checked={preferences.darkMode}
                      onChange={(e) =>
                        handlePrefChange("darkMode", e.target.checked)
                      }
                      sx={{
                        "& .MuiSwitch-switchBase.Mui-checked": {
                          color: "#B8E0D2",
                        },
                        "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                          backgroundColor: "#C8E7D8",
                        },
                      }}
                    />
                  }
                  label="Dark Mode"
                />
                <FormControl fullWidth sx={{ mt: 3 }}>
                  <InputLabel>Currency</InputLabel>
                  <Select
                    value={preferences.currency}
                    label="Currency"
                    onChange={(e) =>
                      handlePrefChange("currency", e.target.value)
                    }
                  >
                    <MenuItem value="INR">₹ INR</MenuItem>
                    <MenuItem value="USD">$ USD</MenuItem>
                    <MenuItem value="EUR">€ EUR</MenuItem>
                  </Select>
                </FormControl>
              </motion.div>
            )}

            {/* Security Tab */}
            {tab === 2 && (
              <motion.div
                key="security"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <Typography variant="h6" gutterBottom color="text.secondary">
                  Security
                </Typography>
                <TextField
                  label="New Password"
                  type="password"
                  fullWidth
                  margin="normal"
                />
                <TextField
                  label="Confirm Password"
                  type="password"
                  fullWidth
                  margin="normal"
                />
                <Button
                  variant="contained"
                  sx={{
                    mt: 3,
                    background: "linear-gradient(90deg, #FFD6E0, #E7C6FF)",
                    color: "#181818ff",
                    borderRadius: 2,
                    px: 3,
                    "&:hover": {
                      background: "linear-gradient(90deg, #FBBED0, #D5B2FF)",
                    },
                  }}
                >
                  Change Password
                </Button>

                <Divider sx={{ my: 4 }} />

                <Button
                  variant="outlined"
                  color="error"
                  onClick={handleLogout}
                  sx={{
                    borderRadius: 2,
                    px: 3,
                    fontWeight: 600,
                    "&:hover": {
                      backgroundColor: "#ffe6ea",
                    },
                  }}
                >
                  Logout
                </Button>
              </motion.div>
            )}
          </Paper>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}