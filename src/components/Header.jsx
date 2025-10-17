import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
      <nav>
        <Link to="/dashboard">Dashboard</Link> |{" "}
        <Link to="/">Logout</Link>
      </nav>
    </header>
  );
}

export default Header;
