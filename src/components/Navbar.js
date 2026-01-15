import { useState } from "react";
import "./Navbar.css";

function Navbar({ setPage }) {
  const [activePage, setActivePage] = useState("dashboard");

  const handlePageChange = (page) => {
    setActivePage(page);
    setPage(page);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <button
          className={`nav-item ${activePage === "dashboard" ? "active" : ""}`}
          onClick={() => handlePageChange("dashboard")}
        >
          <span className="nav-icon">📊</span>
          <span className="nav-label">Dashboard</span>
        </button>
        <button
          className={`nav-item ${activePage === "orders" ? "active" : ""}`}
          onClick={() => handlePageChange("orders")}
        >
          <span className="nav-icon">🛒</span>
          <span className="nav-label">Orders</span>
        </button>
        <button
          className={`nav-item ${activePage === "stock" ? "active" : ""}`}
          onClick={() => handlePageChange("stock")}
        >
          <span className="nav-icon">📦</span>
          <span className="nav-label">Stock</span>
        </button>
        <button
          className={`nav-item ${activePage === "kitchen" ? "active" : ""}`}
          onClick={() => handlePageChange("kitchen")}
        >
          <span className="nav-icon">👨‍🍳</span>
          <span className="nav-label">Kitchen</span>
        </button>
        <button
          className={`nav-item ${activePage === "bills" ? "active" : ""}`}
          onClick={() => handlePageChange("bills")}
        >
          <span className="nav-icon">💳</span>
          <span className="nav-label">Bills</span>
        </button>
        <button
          className={`nav-item ${activePage === "expenses" ? "active" : ""}`}
          onClick={() => handlePageChange("expenses")}
        >
          <span className="nav-icon">💰</span>
          <span className="nav-label">Expenses</span>
        </button>
        <button
          className={`nav-item ${activePage === "reports" ? "active" : ""}`}
          onClick={() => handlePageChange("reports")}
        >
          <span className="nav-icon">📊</span>
          <span className="nav-label">Reports</span>
        </button>
      </div>
    </nav>
  );
}
export default Navbar;
