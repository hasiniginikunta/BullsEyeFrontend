import { Link } from "react-router-dom";

export default function PortfolioList({ stocks, onRemove }) {
  return (
    <div>
      <h3>Portfolio</h3>
      {stocks.length === 0 ? (
        <p>No stocks added yet.</p>
      ) : (
        <ul>
          {stocks.map((stock) => (
            <li key={stock.id}>
              <Link to={`/stock/${stock.symbol}`}>
                {stock.symbol}
              </Link>{" "}
              - {stock.quantity} shares @ ₹{stock.price}
              <button onClick={() => onRemove(stock.id)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
