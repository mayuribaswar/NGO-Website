import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Hope NGO</h2>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/campaigns">Campaigns</Link></li>
        <li><Link to="/volunteer">Volunteer</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
