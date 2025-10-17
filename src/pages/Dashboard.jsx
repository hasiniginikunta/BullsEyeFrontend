import React, { useState, useEffect } from "react";
import DashboardLayout from "../components/DashboardLayout";
import StockCard from "../components/StockCard";
import {
  Grid,
  Button,
  TextField,
  Box,
  Card,
  CardContent,
  Typography,
  CircularProgress,
} from "@mui/material";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { motion } from "framer-motion";
import axios from "axios";

const COLORS = ["#A3C9F9", "#FFD6E0", "#C8E7D8", "#FFF6B7", "#E7C6FF", "#B8E0D2"];
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5002";

export default function Dashboard() {
  const [stocks, setStocks] = useState([]);
  const [symbol, setSymbol] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [riskData, setRiskData] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Fix: use correct localStorage keys
  const userId = localStorage.getItem("userId");
  const userName = localStorage.getItem("userName");

  useEffect(() => {
    if (userId) {
      fetchPortfolioAndRisk();
    } else {
      console.error("No userId found in localStorage!");
    }
  }, [userId]);

  // ✅ Fetch portfolio & risk data
  const fetchPortfolioAndRisk = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/portfolio/${userId}/risk`);
      setRiskData(res.data);
      setStocks(res.data.portfolio || []);
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };


  const handleAddStock = async () => {
    if (!symbol || !quantity || !price)
      return alert("All fields required!");
    try {
      await axios.post(`${API_URL}/portfolio/add`, {
        userId,
        symbol: symbol.toUpperCase(),
        shares: parseInt(quantity),
        avg_price: parseFloat(price),
      });
      fetchPortfolioAndRisk(); // Refresh both portfolio & risk
      setSymbol("");
      setQuantity("");
      setPrice("");
    } catch (err) {
      console.error("Error adding stock:", err);
      alert("Failed to add stock.");
    }
  };

  const handleRemove = async (symbolToRemove) => {
    if (!window.confirm(`Remove ${symbolToRemove}?`)) return;
    try {
      await axios.delete(`${API_URL}/portfolio/remove`, {
        data: { userId, symbol: symbolToRemove },
      });
      fetchPortfolioAndRisk(); // Refresh both portfolio & risk
    } catch (err) {
      console.error("Error removing stock:", err);
      alert("Failed to remove stock.");
    }
  };

  const pieData = stocks.map((s) => ({
    name: s.symbol,
    value: s.shares * s.avg_price,
  }));

  // 🧮 Calculate risk score %
  const risk = riskData?.risk || "Unknown";
  const riskScore =
    risk === "Low" ? 30 : risk === "Medium" ? 60 : risk === "High" ? 90 : 0;

  if (loading) {
    return (
      <DashboardLayout>
        <Box sx={{ textAlign: "center", mt: 10 }}>
          <CircularProgress />
          <Typography sx={{ mt: 2 }}>Loading your portfolio...</Typography>
        </Box>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      {/* 💫 Animated gradient header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          background: "linear-gradient(135deg, #FEE1E8, #D5E7F3, #E7C6FF)",
          padding: "20px",
          borderRadius: "16px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          marginBottom: "30px",
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: "bold", color: "#4A4A4A" }}>
          ✨ Stock Risk Analyzer Dashboard
        </Typography>
        <Typography variant="body2" sx={{ color: "#555" }}>
          Track your portfolio and visualize your stock allocation beautifully.
        </Typography>
      </motion.div>

      {/* Add Stock Form */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 2,
            mb: 3,
            background: "linear-gradient(120deg, #FDEFFB, #E0F7FA)",
            p: 2,
            borderRadius: "12px",
            boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
          }}
        >
          <TextField
            label="Symbol"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value)}
            size="small"
            sx={{ flex: 1, bgcolor: "#fff", borderRadius: "8px" }}
          />
          <TextField
            label="Quantity"
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            size="small"
            sx={{ flex: 1, bgcolor: "#fff", borderRadius: "8px" }}
          />
          <TextField
            label="Price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            size="small"
            sx={{ flex: 1, bgcolor: "#fff", borderRadius: "8px" }}
          />
          <Button
            variant="contained"
            onClick={handleAddStock}
            sx={{
              background: "linear-gradient(90deg, #A3C9F9, #E7C6FF)",
              color: "#fff",
              fontWeight: "bold",
              borderRadius: "10px",
              "&:hover": {
                background: "linear-gradient(90deg, #E7C6FF, #A3C9F9)",
                transform: "scale(1.05)",
                transition: "0.3s",
              },
            }}
          >
            + Add Stock
          </Button>
        </Box>
      </motion.div>

      {/* 💖 Risk Score Card (Live) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
      >
        <Card
          sx={{
            mb: 3,
            p: 2,
            background: "linear-gradient(120deg, #C8E7D8, #FFD6E0)",
            color: "#4A4A4A",
            borderRadius: "14px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
          }}
        >
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: "500" }}>
              Portfolio Risk Score
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: "bold" }}>
              {riskScore}% ({risk})
            </Typography>
          </CardContent>
        </Card>
      </motion.div>

      {/* 🌷 Stock Cards Grid */}
      <Grid container spacing={2}>
        {stocks.map((stock, i) => (
          <Grid item xs={12} sm={6} md={4} key={stock.symbol}>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <StockCard stock={stock} onRemove={() => handleRemove(stock.symbol)} />
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* 🌸 Portfolio Pie Chart */}
      {stocks.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Box sx={{ mt: 5, textAlign: "center" }}>
            <Typography
              variant="h6"
              sx={{ mb: 2, fontWeight: "500", color: "#555" }}
            >
              Portfolio Allocation
            </Typography>
            <PieChart width={320} height={320}>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={110}
                label
                animationDuration={1000}
              >
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </Box>
        </motion.div>
      )}
    </DashboardLayout>
  );
}

console.log("VITE_API_URL:", import.meta.env.VITE_API_URL);
