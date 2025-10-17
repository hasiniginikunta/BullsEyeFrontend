import React, { useEffect, useState } from "react";
import {
  TextField,
  Button,
  Typography,
  List,
  ListItem,
  Paper,
  Box,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5002";

function PortfolioManager() {
  const [stocks, setStocks] = useState([]);
  const [symbol, setSymbol] = useState("");
  const [shares, setShares] = useState("");
  const [avgPrice, setAvgPrice] = useState("");

  const storedUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const userId = storedUser?.id || 1;

  useEffect(() => {
    fetchPortfolio();
  }, []);

  const fetchPortfolio = async () => {
    try {
      const res = await axios.get(`${API_URL}/portfolio/${userId}`);
      setStocks(res.data.portfolio || []);
    } catch (err) {
      console.error("Error fetching portfolio:", err);
    }
  };

  const handleAddStock = async () => {
    if (!symbol || !shares || !avgPrice) return alert("All fields required!");
    try {
      await axios.post(`${API_URL}/portfolio/add`, {
        userId,
        symbol,
        shares: parseInt(shares),
        avg_price: parseFloat(avgPrice),
      });
      fetchPortfolio();
      setSymbol("");
      setShares("");
      setAvgPrice("");
    } catch (err) {
      console.error("Error adding stock:", err);
    }
  };

  const handleRemoveStock = async (symbolToRemove) => {
    try {
      await axios.delete(`${API_URL}/portfolio/remove`, {
        data: { userId, symbol: symbolToRemove },
      });
      fetchPortfolio();
    } catch (err) {
      console.error("Error removing stock:", err);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Paper
        sx={{
          p: 4,
          borderRadius: "20px",
          background: "rgba(255, 255, 255, 0.8)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
        }}
      >
        <Typography
          variant="h5"
          gutterBottom
          sx={{
            textAlign: "center",
            fontWeight: "bold",
            background: "linear-gradient(90deg, #A3C9F9, #E7C6FF)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            mb: 3,
          }}
        >
          ✨ Your Portfolio ✨
        </Typography>

        {/* Input Fields */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: "15px",
            justifyContent: "center",
            mb: 3,
          }}
        >
          <TextField
            label="Stock Symbol"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value.toUpperCase())}
            sx={{
              backgroundColor: "rgba(255,255,255,0.9)",
              borderRadius: "10px",
            }}
          />
          <TextField
            label="Shares"
            type="number"
            value={shares}
            onChange={(e) => setShares(e.target.value)}
            sx={{
              backgroundColor: "rgba(255,255,255,0.9)",
              borderRadius: "10px",
            }}
          />
          <TextField
            label="Avg. Price"
            type="number"
            value={avgPrice}
            onChange={(e) => setAvgPrice(e.target.value)}
            sx={{
              backgroundColor: "rgba(255,255,255,0.9)",
              borderRadius: "10px",
            }}
          />
          <Button
            variant="contained"
            onClick={handleAddStock}
            sx={{
              px: 3,
              borderRadius: "12px",
              textTransform: "none",
              background: "linear-gradient(90deg, #A3C9F9, #E7C6FF)",
              boxShadow: "0 3px 8px rgba(163, 201, 249, 0.5)",
              "&:hover": {
                background: "linear-gradient(90deg, #E7C6FF, #A3C9F9)",
              },
            }}
          >
            Add Stock
          </Button>
        </Box>

        {/* Portfolio List */}
        <List>
          <AnimatePresence>
            {stocks.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                <ListItem
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 1.5,
                    p: 2,
                    borderRadius: "12px",
                    background: "linear-gradient(135deg, #FFF6B7, #FFD6E0)",
                    boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
                    transition: "transform 0.2s ease, box-shadow 0.3s ease",
                    "&:hover": {
                      transform: "scale(1.02)",
                      boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
                    },
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: "bold",
                      color: "#555",
                    }}
                  >
                    {s.symbol} — {s.shares} shares @ ₹{s.avg_price}
                  </Typography>

                  <Button
                    variant="outlined"
                    color="error"
                    onClick={() => handleRemoveStock(s.symbol)}
                    sx={{
                      borderRadius: "10px",
                      textTransform: "none",
                      borderColor: "#ffb3c6",
                      color: "#d32f2f",
                      "&:hover": {
                        backgroundColor: "#ffe4eb",
                        borderColor: "#d32f2f",
                      },
                    }}
                  >
                    Remove
                  </Button>
                </ListItem>
              </motion.div>
            ))}
          </AnimatePresence>
        </List>
      </Paper>
    </motion.div>
  );
}

export default PortfolioManager;
