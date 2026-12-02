import React from "react";

function Cart({ cartItems, onClose, onRemove, onUpdateQuantity }) {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h4>Your Cart</h4>

          <button className="close-btn" onClick={onClose}>
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <i className="bi bi-bag-x"></i>
            <h5>Your cart is empty</h5>
            <p>Add something delicious!</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-info">
                    <h6>{item.name}</h6>
                    <p>${item.price.toFixed(2)}</p>

                    <div className="quantity-controls">
                      <button onClick={() => onUpdateQuantity(item.id, -1)}>
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button onClick={() => onUpdateQuantity(item.id, 1)}>
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => onRemove(item.id)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="total-row">
                <span>Total</span>
                <strong>${total.toFixed(2)}</strong>
              </div>

              <button
                className="checkout-btn"
                onClick={() => alert("Thank you! Your demo order is ready.")}
              >
                Place Order
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
