import { Link, useNavigate } from "react-router-dom";
import "../styles/header.css";

function Header() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <header className="header">
      <div className="header__left">
        <Link to="/" className="header__logo">
          Tech Store
        </Link>
      </div>

      <div className="header__center">
        {!token && (
          <Link to="/" className="header__link">
            Home
          </Link>
        )}

        {token && role === "user" && (
          <>
            <Link to="/user-home" className="header__link">
              User Home
            </Link>

            <Link to="/cart" className="header__link">
              Cart
            </Link>

            <Link to="/orders" className="header__link">
              Orders
            </Link>
          </>
        )}

        {token && role === "admin" && (
          <Link to="/admin" className="header__link">
            Admin Panel
          </Link>
        )}
      </div>

      <div className="header__right">
        {!token && (
          <>
            <Link to="/login" className="header__button">
              Login
            </Link>
            <Link to="/register" className="header__button">
              Register
            </Link>
            <Link to="/admin-login" className="header__button">
              Admin Login
            </Link>
          </>
        )}

        {token && (
          <button type="button" className="header__button" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </header>
  );
}

export default Header;