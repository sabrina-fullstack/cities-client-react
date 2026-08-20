import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>
      {" | "}
      <Link to="/cities">Cities</Link>
      {" | "}
      <Link to="/add-city">Add City</Link>
    </nav>
  );
}

export default Navbar;
