import { useState } from "react";
import "./Orders.css";

function Orders({ products, confirmOrder }) {
  const [customer, setCustomer] = useState("");
  const [tableNumber, setTableNumber] = useState("");
  const [cart, setCart] = useState([]);

  const addItem = (product) => {
    setCart([...cart, product]);
  };

  const removeItem = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const total = cart.reduce((sum, i) => sum + i.price, 0);

  const handleConfirmOrder = () => {
    if (!customer.trim()) {
      alert("Please enter customer name");
      return;
    }
    if (!tableNumber.trim()) {
      alert("Please enter table number");
      return;
    }
    if (cart.length === 0) {
      alert("Please add items to cart");
      return;
    }
    confirmOrder(customer, cart, tableNumber);
    setCustomer("");
    setTableNumber("");
    setCart([]);
  };

  return (
    <div className="orders-page">
      <div className="orders-header">
        <h1>Create New Order</h1>
        <p className="orders-subtitle">Select products and create order for customer</p>
      </div>

      <div className="orders-container">
        <div className="products-section">
          <div className="section-header">
            <h2>Available Products</h2>
            <span className="product-count">{products.length} items</span>
          </div>

          <div className="products-grid">
            {products.map((p) => (
              <div key={p.id} className="product-card">
                <div className="product-info">
                  <div className="product-icon">🍽️</div>
                  <div className="product-details">
                    <h3 className="product-name">{p.name}</h3>
                    <p className="product-price">₹{p.price}</p>
                    <p className="product-stock">Stock: {p.stock}</p>
                  </div>
                </div>
                <button
                  className="add-btn"
                  onClick={() => addItem(p)}
                  disabled={p.stock === 0}
                >
                  {p.stock === 0 ? "Out of Stock" : "Add to Cart"}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="cart-section">
          <div className="cart-card">
            <div className="cart-header">
              <h2>Order Summary</h2>
              <span className="cart-count">{cart.length} items</span>
            </div>

            <div className="customer-input-wrapper">
              <label htmlFor="customer-name">Customer Name</label>
              <input
                id="customer-name"
                type="text"
                className="customer-input"
                placeholder="Enter customer name"
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
              />
            </div>

            <div className="customer-input-wrapper">
              <label htmlFor="table-number">Table Number</label>
              <input
                id="table-number"
                type="text"
                className="customer-input"
                placeholder="Enter table number"
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
              />
            </div>

            <div className="cart-items">
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <div className="empty-icon">🛒</div>
                  <p>Your cart is empty</p>
                  <small>Add products to get started</small>
                </div>
              ) : (
                <>
                  {cart.map((item, index) => (
                    <div key={index} className="cart-item">
                      <div className="cart-item-info">
                        <span className="cart-item-name">{item.name}</span>
                        <span className="cart-item-price">₹{item.price}</span>
                      </div>
                      <button
                        className="remove-btn"
                        onClick={() => removeItem(index)}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </>
              )}
            </div>

            <div className="cart-footer">
              <div className="total-section">
                <span className="total-label">Total Amount</span>
                <span className="total-amount">₹{total}</span>
              </div>

              <button
                className="confirm-btn"
                onClick={handleConfirmOrder}
                disabled={cart.length === 0 || !customer.trim()}
              >
                Confirm Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Orders;
