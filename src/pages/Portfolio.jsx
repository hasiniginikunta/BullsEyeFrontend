// src/pages/Portfolio.jsx
import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Paper,
  Box,
  TextField,
  Button,
  Card,
  CardContent,
  CircularProgress,
} from "@mui/material";
import { motion } from "framer-motion";
import DashboardLayout from "../components/DashboardLayout";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5002";

function Portfolio() {
  const [portfolio, setPortfolio] = useState([]);
  const [symbol, setSymbol] = useState("");
  const [shares, setShares] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(false);
  const [riskScore, setRiskScore] = useState(null);

  const userId = localStorage.getItem("userId");

  // 🟢 Fetch portfolio from backend
  const fetchPortfolio = async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}/portfolio/${userId}`);
      setPortfolio(res.data.portfolio || []);
    } catch (err) {
      console.error("Error fetching portfolio:", err);
    } finally {
      setLoading(false);
    }
  };

  // 🧠 Fetch Risk Analysis (calls backend → ML model)
  const fetchRisk = async () => {
    if (!userId) return;
    try {
      const res = await axios.get(`${API_URL}/portfolio/${userId}/risk`);
      const riskValue = res.data.risk;
      if (typeof riskValue === "number") {
        setRiskScore(`${riskValue}%`);
      } else {
        setRiskScore(riskValue); // “Low”, “Medium”, “High”
      }
    } catch (err) {
      console.error("Error fetching risk:", err);
    }
  };

  // 🟣 Add new stock to portfolio
  const handleAddStock = async () => {
    if (!symbol || !shares || !price) return alert("Fill all fields!");
    try {
      await axios.post(`${API_URL}/portfolio/add`, {
        userId,
        symbol,
        shares: parseFloat(shares),
        avg_price: parseFloat(price),
        transactionType: "BUY",
      });
      setSymbol("");
      setShares("");
      setPrice("");
      fetchPortfolio();
      fetchRisk();
    } catch (err) {
      console.error("Error adding stock:", err);
    }
  };

  useEffect(() => {
    fetchPortfolio();
    fetchRisk();
  }, [userId]);

  return (
    <DashboardLayout>
      <Box
        sx={{
          minHeight: "100vh",
          py: 5,
          background: "linear-gradient(135deg, #FDEFFB, #E0F7FA, #FFF6B7)",
          backgroundSize: "200% 200%",
          animation: "gradientShift 6s ease infinite",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Container maxWidth="md">
            <Paper
              elevation={5}
              sx={{
                p: 5,
                borderRadius: "20px",
                background: "rgba(255, 255, 255, 0.85)",
                backdropFilter: "blur(12px)",
                boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
              }}
            >
              <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Typography
                  variant="h4"
                  gutterBottom
                  sx={{
                    fontWeight: "bold",
                    textAlign: "center",
                    background: "linear-gradient(90deg, #8bbefdff, #c26dfeff)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    mb: 3,
                  }}
                >
                  📈 Portfolio Management
                </Typography>

                <Typography
                  variant="body1"
                  align="center"
                  sx={{
                    mb: 4,
                    color: "#555",
                    fontSize: "1.05rem",
                  }}
                >
                  Manage your stocks effortlessly — add, edit, or remove them
                  while watching your portfolio sync beautifully with backend data.
                </Typography>
              </motion.div>

              {/* ---- Stock Input Form ---- */}
              <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap" }}>
                <TextField
                  label="Symbol"
                  value={symbol}
                  onChange={(e) => setSymbol(e.target.value)}
                />
                <TextField
                  label="Quantity"
                  type="number"
                  value={shares}
                  onChange={(e) => setShares(e.target.value)}
                />
                <TextField
                  label="Price"
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleAddStock}
                >
                  Add Stock
                </Button>
              </Box>

              {/* ---- Risk Score ---- */}
              {riskScore && (
                <Card
                  sx={{
                    backgroundColor: "#A3CEF1",
                    color: "#fff",
                    textAlign: "center",
                    mb: 3,
                    p: 2,
                    borderRadius: "12px",
                  }}
                >
                  <CardContent>
                    <Typography variant="h6">Portfolio Risk Score</Typography>
                    <Typography variant="h3">{riskScore}</Typography>
                  </CardContent>
                </Card>
              )}

              {/* ---- Portfolio List ---- */}
              {loading ? (
                <Box sx={{ textAlign: "center", mt: 3 }}>
                  <CircularProgress />
                </Box>
              ) : (
                portfolio.map((item) => (
                  <Card key={item.id} sx={{ mb: 2 }}>
                    <CardContent>
                      <Typography variant="h6">{item.symbol}</Typography>
                      <Typography>Shares: {item.shares}</Typography>
                      <Typography>Average Price: ₹{item.avg_price}</Typography>
                    </CardContent>
                  </Card>
                ))
              )}
            </Paper>
          </Container>
        </motion.div>

        {/* ✨ Animated gradient background effect */}
        <style>
          {`
            @keyframes gradientShift {
              0% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
              100% { background-position: 0% 50%; }
            }
          `}
        </style>
      </Box>
    </DashboardLayout>
  );
}

export default Portfolio;
