import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>PulseWorks AI</h2>

      <div className="nav-links">
        <Link to="/">Tasks</Link>
        <Link to="/analytics">Analytics</Link>
        <Link to="/settings">Settings</Link>
      </div>
    </nav>
  );
}

export default Navbar;