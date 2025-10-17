import React, { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import {
  Card,
  CardContent,
  Typography,
  Box,
  CircularProgress,
} from "@mui/material";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import axios from "axios";

const COLORS = ["#A3CEF1", "#F7C59F", "#B8E986", "#FF9AA2"];
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5002";

export default function RiskAnalysis() {
  const [riskData, setRiskData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const fetchRiskData = async () => {
      try {
        setLoading(true);
        // Assuming your backend route is fixed and returns a structure like:
        // { risk: "Medium", portfolio: [{ symbol: 'APPL', shares: 10, avg_price: 60 }] }
        const res = await axios.get(`${API_URL}/portfolio/${userId}/risk`);
        setRiskData(res.data);
      } catch (err) {
        console.error("Error fetching risk data:", err);
        // Note: The previous error was a 404, ensure the backend route is correct
        setError("Failed to load risk analysis data. Check the server connection.");
      } finally {
        setLoading(false);
      }
    };

    if (userId) fetchRiskData();
  }, [userId]);

  if (loading) {
    return (
      <DashboardLayout>
        <Box sx={{ textAlign: "center", mt: 10 }}>
          <CircularProgress />
          <Typography sx={{ mt: 2 }}>Loading Risk Analysis...</Typography>
        </Box>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <Typography color="error" sx={{ mt: 4, textAlign: "center" }}>
          {error}
        </Typography>
      </DashboardLayout>
    );
  }

  if (!riskData || !riskData.portfolio || !Array.isArray(riskData.portfolio)) {
    return (
      <DashboardLayout>
        <Typography sx={{ mt: 4, textAlign: "center" }}>
          No portfolio or risk data found.
        </Typography>
      </DashboardLayout>
    );
  }

  // ✅ Extract backend data safely
  const { risk, portfolio } = riskData;

  // ✅ Calculate total & allocation for chart
  const totalValue = portfolio.reduce(
    (acc, stock) => acc + stock.shares * stock.avg_price,
    0
  );
  
  const allocation = portfolio.map((stock) => ({
    name: stock.symbol,
    value: stock.shares * stock.avg_price,
  }));

  // ✅ Risk score visualization mapping
  const riskScore =
    risk === "Low" ? 30 : risk === "Medium" ? 60 : risk === "High" ? 90 : 0;

  // 🐛 FIX: Custom function to render the pie chart labels 
  // This ensures the label is visible and centered even for a 100% slice.
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, name, value }) => {
    // Only one slice? Center the label in the middle of the pie.
    if (allocation.length === 1) {
      return (
        <text x={cx} y={cy} textAnchor="middle" fill="#000" dominantBaseline="central" fontSize="16" fontWeight="bold">
          {`${name}: ₹${value.toLocaleString()}`}
        </text>
      );
    }
    
    // Multiple slices? Place the label in the center of the arc.
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
    const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));

    return (
      <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central" fontSize="12">
        {name}
      </text>
    );
  };
  
  // ✅ Animate + retain your previous layout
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
        <Typography
          variant="h4"
          gutterBottom
          sx={{
            textAlign: "center",
            background: "linear-gradient(90deg, #89beffff, #d69cffff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: "bold",
            mb: 3,
          }}
        >
          💹 Risk Analysis
        </Typography>

        {/* Risk Card */}
        <Card
          sx={{
            mb: 4,
            p: 2,
            bgcolor:
              risk === "High"
                ? "#ff98a1ff"
                : risk === "Medium"
                ? "#ffd9bcff"
                : "#ceff9dff",
            color: "#000000ff",
            textAlign: "center",
          }}
        >
          <CardContent>
            <Typography variant="h6">Portfolio Risk Score</Typography>
            <Typography variant="h3">
              {riskScore}% ({risk})
            </Typography>
            <Typography sx={{ mt: 1 }}>
              Total Portfolio Value: ₹{totalValue.toLocaleString()}
            </Typography>
          </CardContent>
        </Card>

        {/* Portfolio Allocation Chart */}
        <Box sx={{ mt: 3, textAlign: "center" }}>
          <Typography variant="h6" gutterBottom>
            Portfolio Allocation
          </Typography>
          {allocation.length > 0 ? (
            <PieChart width={320} height={320}>
              <Pie
                data={allocation}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={120}
                // Use the custom label function
                label={renderCustomizedLabel}
                labelLine={false} // Hide the line connecting to the label
              >
                {allocation.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
            </PieChart>
          ) : (
            <Typography>No stocks in portfolio to display allocation.</Typography>
          )}
        </Box>

        {/* Gradient animation style */}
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