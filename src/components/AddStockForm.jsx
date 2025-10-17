import { useState } from "react";

function AddStockForm({ onAdd }) {
  const [symbol, setSymbol] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!symbol || !quantity || !price) return;

    const newStock = {
      id: Date.now(),
      symbol: symbol.toUpperCase(),
      quantity: parseInt(quantity),
      price: parseFloat(price),
    };

    onAdd(newStock);
    setSymbol("");
    setQuantity("");
    setPrice("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="text" 
        placeholder="Stock Symbol (e.g. AAPL)" 
        value={symbol} 
        onChange={(e) => setSymbol(e.target.value)} 
      />
      <input 
        type="number" 
        placeholder="Quantity" 
        value={quantity} 
        onChange={(e) => setQuantity(e.target.value)} 
      />
      <input 
        type="number" 
        placeholder="Price" 
        value={price} 
        onChange={(e) => setPrice(e.target.value)} 
      />
      <button type="submit">Add Stock</button>
    </form>
  );
}

export default AddStockForm;
