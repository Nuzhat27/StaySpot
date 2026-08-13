import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header>
      <nav>
        <Link to="/">StaySpot</Link>

        <div>
          <Link to="/explore">Explore</Link>
          <Link to="/login">Sign in</Link>
          <Link to="/register">Get started</Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;