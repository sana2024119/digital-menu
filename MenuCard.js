import React from "react";

function MenuCard({ item, onAddToCart }) {
  return (
    <div className="menu-card">
      <div className="menu-image-wrapper">
        <img
          src={item.image}
          alt={item.name}
          className="menu-image"
          onError={(e) => {
            console.log("Image failed:", item.name, item.image);
            e.target.src = "https://placehold.co/600x400?text=Lemonade";
          }}
        />

        <span className="product-category">{item.category}</span>
      </div>

      <div className="menu-card-body">
        <h5>{item.name}</h5>

        <p>{item.description}</p>

        <div className="menu-card-footer">
          <span className="product-price">${item.price.toFixed(2)}</span>

          <button className="add-btn" onClick={() => onAddToCart(item)}>
            <i className="bi bi-plus-lg"></i>
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default MenuCard;
