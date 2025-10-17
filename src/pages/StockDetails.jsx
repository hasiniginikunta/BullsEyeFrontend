import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function StockDetails() {
  const { symbol } = useParams();
  const [stockData, setStockData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStockData = async () => {
      try {
        // Example using Alpha Vantage (replace with your API key)
        // const API_KEY = "YOUR_API_KEY";
        // const response = await axios.get(
        //   `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${API_KEY}`
        // );

        // Mock data (since APIs often have limits)
        const response = {
          data: {
            "Global Quote": {
              "01. symbol": symbol,
              "05. price": "145.20",
              "10. change percent": "0.75%",
              "06. volume": "10200000",
            },
          },
        };

        setStockData(response.data["Global Quote"]);
      } catch (error) {
        console.error("Error fetching stock data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStockData();
  }, [symbol]);

  if (loading) return <p>Loading stock details...</p>;

  return (
    <div>
      <h2>Stock Details: {symbol}</h2>
      {stockData ? (
        <div>
          <p>Price: ${stockData["05. price"]}</p>
          <p>Change: {stockData["10. change percent"]}</p>
          <p>Volume: {stockData["06. volume"]}</p>
        </div>
      ) : (
        <p>No data available</p>
      )}
    </div>
  );
}

export default StockDetails;
