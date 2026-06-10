import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const logout = () => {
    localStorage.removeItem("loggedIn");
    navigate("/login");
  };

  return (
    // <nav className="navbar navbar-dark bg-dark px-4">
    <nav className="navbar navbar-dark bg-dark px-4 fixed-top">
      {" "}
      <h4 className="text-warning">📦 FoodPro</h4>
      <div className="d-flex gap-2 flex-wrap">
        <Link to="/dashboard" className="btn btn-light btn-sm">
          Dashboard
        </Link>

        <Link to="/food" className="btn btn-warning btn-sm">
          Food ({cart.length})
        </Link>

        <Link to="/contact" className="btn btn-info btn-sm">
          Contact
        </Link>

        <Link to="/profile" className="btn btn-success btn-sm">
          Profile
        </Link>

        <Link to="/chat" className="btn btn-secondary btn-sm">
          AI Chat
        </Link>

        <button onClick={logout} className="btn btn-danger btn-sm">
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
