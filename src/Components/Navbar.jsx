import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCartCount } from "../fetures/ShoppingCart/cartSlice";

function Navbar() {
  const cartCount = useSelector(selectCartCount);

  return (
    <header className="nav-shell">
      <nav className="navbar" aria-label="Main navigation">
        <NavLink to="/" className="brand">
          <span className="brand-mark">T</span>
          <span>
            <span className="brand-name">Tawakulli Store</span>
            <span className="brand-subtitle">API marketplace</span>
          </span>
        </NavLink>

        <div className="nav-actions">
          <NavLink className="nav-link" to="/#products">
            Products
          </NavLink>
          <NavLink
            className="cart-button"
            to="/cart"
            aria-label={`View cart with ${cartCount} items`}
          >
            <span className="cart-icon" aria-hidden="true">
              Cart
            </span>
            <span className="cart-count">{cartCount}</span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
