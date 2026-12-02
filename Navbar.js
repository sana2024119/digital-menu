import React from "react";

function Navbar({ cartCount, onCartClick, darkMode, onToggleTheme }) {
  return (
    <nav className="navbar navbar-expand-lg fixed-top">
      <div className="container">
        <a className="navbar-brand brand-logo" href="#home">
          BLOOM<span>.</span>
        </a>

        <div className="navbar-actions">
          <button
            className="theme-btn"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
          >
            <i className={`bi ${darkMode ? "bi-sun" : "bi-moon"}`}></i>
          </button>

          <button className="cart-btn" onClick={onCartClick}>
            <i className="bi bi-bag"></i>
            <span>Cart</span>
            <span className="cart-count">{cartCount}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
