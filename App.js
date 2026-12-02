import React, { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import CategoryFilter from "./components/CategoryFilter";
import MenuCard from "./components/MenuCard";
import Cart from "./components/Cart";

import menuData from "./data/menuData.json";

import "./App.css";

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("bloom-cart")) || [];
    } catch {
      return [];
    }
  });

  const [showCart, setShowCart] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const categories = ["All", "Food", "Drinks", "Desserts"];

  useEffect(() => {
    localStorage.setItem("bloom-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const filteredItems = menuData.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;

    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const addToCart = (product) => {
    setCartItems((previousItems) => {
      const existingItem = previousItems.find((item) => item.id === product.id);

      if (existingItem) {
        return previousItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...previousItems, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== id),
    );
  };

  const updateQuantity = (id, change) => {
    setCartItems((previousItems) =>
      previousItems
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + change } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className={`app ${darkMode ? "dark-mode" : ""}`} id="home">
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setShowCart(true)}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode(!darkMode)}
      />

      <section className="hero-section">
        <div className="container">
          <p className="hero-subtitle">WELCOME TO BLOOM</p>

          <h1>
            Good food.
            <br />
            Good mood.
          </h1>

          <p className="hero-description">
            Discover your favorite flavors, freshly prepared and made with love.
          </p>

          <a href="#menu" className="hero-btn">
            Explore Menu <i className="bi bi-arrow-down"></i>
          </a>
        </div>
      </section>

      <main className="container menu-section" id="menu">
        <div className="section-heading">
          <div>
            <p className="section-subtitle">OUR SELECTION</p>
            <h2>Explore Our Menu</h2>
          </div>

          <span className="menu-count">{filteredItems.length} items</span>
        </div>

        <div className="menu-controls">
          <CategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />

          <div className="search-box">
            <i className="bi bi-search"></i>

            <input
              type="text"
              placeholder="Search menu..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="row g-4">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <div className="col-12 col-sm-6 col-lg-4" key={item.id}>
                <MenuCard item={item} onAddToCart={addToCart} />
              </div>
            ))
          ) : (
            <div className="no-results">
              <i className="bi bi-search"></i>
              <h4>No items found</h4>
              <p>Try another search or category.</p>
            </div>
          )}
        </div>
      </main>

      <footer className="footer">
        <h3>
          BLOOM<span>.</span>
        </h3>
        <p>Made with love. Served with passion.</p>
        <small>© 2026 BLOOM. All rights reserved.</small>
      </footer>

      {showCart && (
        <Cart
          cartItems={cartItems}
          onClose={() => setShowCart(false)}
          onRemove={removeFromCart}
          onUpdateQuantity={updateQuantity}
        />
      )}
    </div>
  );
}

export default App;
