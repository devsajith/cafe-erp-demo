import { useState } from "react";
import "./Stock.css";

function Stock({ products, vendors, addVendor, updateStock, stockHistory }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddVendor, setShowAddVendor] = useState(false);
  const [showStockAdjust, setShowStockAdjust] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeTab, setActiveTab] = useState("inventory");

  // Vendor form state
  const [vendorName, setVendorName] = useState("");
  const [vendorContact, setVendorContact] = useState("");
  const [vendorEmail, setVendorEmail] = useState("");

  // Stock adjustment state
  const [adjustmentType, setAdjustmentType] = useState("add");
  const [adjustmentQty, setAdjustmentQty] = useState("");
  const [adjustmentReason, setAdjustmentReason] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalProducts = products.length;
  const lowStockItems = products.filter((p) => p.stock <= 5);
  const outOfStockItems = products.filter((p) => p.stock === 0).length;
  const totalStockValue = products.reduce((sum, p) => sum + p.stock, 0);

  const getStockStatus = (stock) => {
    if (stock === 0) return "out";
    if (stock <= 5) return "low";
    return "good";
  };

  const handleAddVendor = () => {
    if (!vendorName || !vendorContact) {
      alert("Please fill in required fields");
      return;
    }
    addVendor({ name: vendorName, contact: vendorContact, email: vendorEmail });
    setVendorName("");
    setVendorContact("");
    setVendorEmail("");
    setShowAddVendor(false);
  };

  const handleStockAdjustment = () => {
    if (!adjustmentQty || !adjustmentReason) {
      alert("Please fill in all fields");
      return;
    }
    const qty = parseInt(adjustmentQty);
    const newStock = adjustmentType === "add"
      ? selectedProduct.stock + qty
      : selectedProduct.stock - qty;

    updateStock(selectedProduct.id, Math.max(0, newStock), adjustmentReason);
    setAdjustmentQty("");
    setAdjustmentReason("");
    setShowStockAdjust(false);
    setSelectedProduct(null);
  };

  return (
    <div className="stock-page">
      <div className="stock-header">
        <div>
          <h1>Inventory Management</h1>
          <p className="stock-subtitle">Advanced stock tracking and vendor management</p>
        </div>
      </div>

      {/* Low Stock Alerts */}
      {lowStockItems.length > 0 && (
        <div className="alert-banner">
          <div className="alert-icon">⚠️</div>
          <div className="alert-content">
            <strong>Low Stock Alert!</strong>
            <span>{lowStockItems.length} items need restocking: {lowStockItems.map(p => p.name).join(", ")}</span>
          </div>
        </div>
      )}

      <div className="stock-stats">
        <div className="stat-box">
          <div className="stat-label">Total Products</div>
          <div className="stat-value">{totalProducts}</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Total Stock Units</div>
          <div className="stat-value">{totalStockValue}</div>
        </div>
        <div className="stat-box warning">
          <div className="stat-label">Low Stock</div>
          <div className="stat-value">{lowStockItems.length}</div>
        </div>
        <div className="stat-box danger">
          <div className="stat-label">Out of Stock</div>
          <div className="stat-value">{outOfStockItems}</div>
        </div>
      </div>

      <div className="tabs-container">
        <button
          className={`tab-btn ${activeTab === "inventory" ? "active" : ""}`}
          onClick={() => setActiveTab("inventory")}
        >
          📦 Inventory
        </button>
        <button
          className={`tab-btn ${activeTab === "vendors" ? "active" : ""}`}
          onClick={() => setActiveTab("vendors")}
        >
          🏢 Vendors
        </button>
        <button
          className={`tab-btn ${activeTab === "history" ? "active" : ""}`}
          onClick={() => setActiveTab("history")}
        >
          📊 Stock History
        </button>
      </div>

      {activeTab === "inventory" && (
        <>
          <div className="stock-controls">
            <div className="search-box">
              <input
                type="text"
                className="search-input"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="products-container">
            {filteredProducts.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📦</div>
                <p>No products found</p>
                <small>
                  {searchTerm ? "Try adjusting your search" : "Products will appear here"}
                </small>
              </div>
            ) : (
              <div className="products-grid">
                {filteredProducts.map((p) => (
                  <div key={p.id} className={`product-card ${getStockStatus(p.stock)}`}>
                    <div className="product-header">
                      <div className="product-icon">📦</div>
                      <span className={`stock-badge ${getStockStatus(p.stock)}`}>
                        {p.stock === 0 ? "Out of Stock" : p.stock <= 5 ? "Low Stock" : "In Stock"}
                      </span>
                    </div>
                    <div className="product-body">
                      <h3 className="product-name">{p.name}</h3>
                      <div className="product-details">
                        <div className="detail-item">
                          <span className="detail-label">Price</span>
                          <span className="detail-value">₹{p.price}</span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-label">Stock</span>
                          <span className={`detail-value stock-count ${getStockStatus(p.stock)}`}>
                            {p.stock} units
                          </span>
                        </div>
                        {p.vendor && (
                          <div className="detail-item">
                            <span className="detail-label">Vendor</span>
                            <span className="detail-value">{p.vendor}</span>
                          </div>
                        )}
                      </div>
                      <button
                        className="adjust-stock-btn"
                        onClick={() => {
                          setSelectedProduct(p);
                          setShowStockAdjust(true);
                        }}
                      >
                        Adjust Stock
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {activeTab === "vendors" && (
        <div className="vendors-section">
          <div className="section-header">
            <h2>Vendor Management</h2>
            <button className="add-btn" onClick={() => setShowAddVendor(true)}>
              + Add Vendor
            </button>
          </div>
          <div className="vendors-grid">
            {vendors && vendors.length > 0 ? (
              vendors.map((vendor) => (
                <div key={vendor.id} className="vendor-card">
                  <div className="vendor-icon">🏢</div>
                  <h3>{vendor.name}</h3>
                  <p>📞 {vendor.contact}</p>
                  {vendor.email && <p>📧 {vendor.email}</p>}
                </div>
              ))
            ) : (
              <div className="empty-state">
                <div className="empty-icon">🏢</div>
                <p>No vendors added</p>
                <small>Click "Add Vendor" to get started</small>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === "history" && (
        <div className="history-section">
          <h2>Stock Movement History</h2>
          <div className="history-table-container">
            {stockHistory && stockHistory.length > 0 ? (
              <table className="history-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Product</th>
                    <th>Action</th>
                    <th>Quantity</th>
                    <th>Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {stockHistory.map((entry) => (
                    <tr key={entry.id}>
                      <td>{entry.date}</td>
                      <td>{entry.productName}</td>
                      <td>
                        <span className={`action-badge ${entry.action}`}>
                          {entry.action}
                        </span>
                      </td>
                      <td>{entry.quantity}</td>
                      <td>{entry.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">📊</div>
                <p>No stock history</p>
                <small>Stock movements will appear here</small>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Add Vendor Modal */}
      {showAddVendor && (
        <div className="modal-overlay" onClick={() => setShowAddVendor(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Add New Vendor</h2>
            <div className="form-group">
              <label>Vendor Name *</label>
              <input
                type="text"
                value={vendorName}
                onChange={(e) => setVendorName(e.target.value)}
                placeholder="Enter vendor name"
              />
            </div>
            <div className="form-group">
              <label>Contact Number *</label>
              <input
                type="text"
                value={vendorContact}
                onChange={(e) => setVendorContact(e.target.value)}
                placeholder="Enter contact number"
              />
            </div>
            <div className="form-group">
              <label>Email (Optional)</label>
              <input
                type="email"
                value={vendorEmail}
                onChange={(e) => setVendorEmail(e.target.value)}
                placeholder="Enter email address"
              />
            </div>
            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setShowAddVendor(false)}>
                Cancel
              </button>
              <button className="submit-btn" onClick={handleAddVendor}>
                Add Vendor
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Stock Adjustment Modal */}
      {showStockAdjust && selectedProduct && (
        <div className="modal-overlay" onClick={() => setShowStockAdjust(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Adjust Stock - {selectedProduct.name}</h2>
            <p className="current-stock">Current Stock: {selectedProduct.stock} units</p>

            <div className="form-group">
              <label>Adjustment Type</label>
              <select value={adjustmentType} onChange={(e) => setAdjustmentType(e.target.value)}>
                <option value="add">Add Stock</option>
                <option value="remove">Remove Stock</option>
              </select>
            </div>

            <div className="form-group">
              <label>Quantity</label>
              <input
                type="number"
                value={adjustmentQty}
                onChange={(e) => setAdjustmentQty(e.target.value)}
                placeholder="Enter quantity"
                min="1"
              />
            </div>

            <div className="form-group">
              <label>Reason</label>
              <select value={adjustmentReason} onChange={(e) => setAdjustmentReason(e.target.value)}>
                <option value="">Select reason</option>
                <option value="Purchase">Purchase</option>
                <option value="Sale">Sale</option>
                <option value="Damage">Damage</option>
                <option value="Expired">Expired</option>
                <option value="Correction">Stock Correction</option>
              </select>
            </div>

            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setShowStockAdjust(false)}>
                Cancel
              </button>
              <button className="submit-btn" onClick={handleStockAdjustment}>
                Update Stock
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Stock;
