import { Link } from "react-router-dom";

export default function Navbar({ cartCount }) {
  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <Link to="/" className="navbar-brand">
        Game Store
      </Link>

      <div>
        <Link to="/deals" className="btn btn-outline-light me-2">
          serch
        </Link>
        <Link to="/cart" className="btn btn-warning">
          🛒 Cart ({cartCount})
        </Link>
      </div>
    </nav>
  );
}
