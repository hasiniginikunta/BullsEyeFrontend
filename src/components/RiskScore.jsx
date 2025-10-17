// src/components/RiskScore.jsx
import React, { useEffect, useState } from "react";
import { Card, CardContent, Typography, CircularProgress, Box, Button } from "@mui/material";

const API = import.meta.env.VITE_API_URL || "http://localhost:5002";

console.log("Backend API URL is:", API);

function RiskScore({ userId: userIdProp }) {
  const stored = typeof window !== "undefined" ? localStorage.getItem("userId") : null;
  const userId = userIdProp || (stored ? Number(stored) : 1); // default to 1 for testing

  const [loading, setLoading] = useState(true);
  const [risk, setRisk] = useState(null);
  const [features, setFeatures] = useState(null);
  const [portfolio, setPortfolio] = useState([]);
  const [error, setError] = useState(null);

  const fetchRisk = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API}/portfolio/${userId}/risk`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      // The backend returns something like:
      // { userId, features, risk, computed_at, portfolio }
      setRisk(data.risk);
      setFeatures(data.features);
      setPortfolio(data.portfolio || []);
    } catch (err) {
      console.error("Error fetching risk:", err);
      setError("Unable to fetch risk score");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRisk();
  }, [userId]);

  const color = risk === "High" ? "#ff4d4f" : risk === "Medium" ? "#faad14" : "#52c41a";

  return (
    <Card sx={{ p: 2 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>Portfolio Risk Analysis</Typography>

        {loading ? (
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <CircularProgress size={20} />
            <Typography>Calculating risk...</Typography>
          </Box>
        ) : error ? (
          <Typography color="error">{error}</Typography>
        ) : risk ? (
          <>
            <Typography variant="h4" sx={{ color, mt: 1, mb: 1 }}>
              {risk} Risk
            </Typography>

            {features && (
              <Typography variant="body2" sx={{ mb: 2 }}>
                Portfolio Size: {features.portfolio_size} | 
                Total Value: ₹{Number(features.total_value).toLocaleString()}
              </Typography>
            )}

            <Typography variant="subtitle2" sx={{ mt: 1 }}>Holdings:</Typography>
            <ul>
              {portfolio.length > 0 ? (
                portfolio.map((p) => (
                  <li key={p.id}>
                    {p.symbol} — {p.shares} shares @ ₹{p.avg_price}
                  </li>
                ))
              ) : (
                <li>No holdings</li>
              )}
            </ul>

            <Button
              variant="outlined"
              onClick={fetchRisk}
              sx={{ mt: 2 }}
            >
              🔁 Recalculate Risk
            </Button>
          </>
        ) : (
          <Typography>No risk data found</Typography>
        )}
      </CardContent>
    </Card>
  );
}

export default RiskScore;
