// src/components/StockCard.jsx
import React from "react";
import { Card, CardContent, Typography, Button, Box } from "@mui/material";

export default function StockCard({ stock, onRemove }) {
  return (
    <Card
      sx={{
        minWidth: 220,
        margin: 2,
        boxShadow: 3,
        borderRadius: 2,
        transition: "0.3s",
        "&:hover": { transform: "translateY(-5px)", boxShadow: 6 },
        backgroundColor: "background.paper",
      }}
    >
      <CardContent>
        <Typography variant="h6" color="primary">{stock.symbol}</Typography>
        <Typography>Quantity: {stock.quantity}</Typography>
        <Typography>Price: ₹{stock.price}</Typography>
        <Box sx={{ mt: 2 }}>
          <Button variant="contained" color="error" onClick={() => onRemove(stock.id)}>Remove</Button>
        </Box>
      </CardContent>
    </Card>
  );
}
