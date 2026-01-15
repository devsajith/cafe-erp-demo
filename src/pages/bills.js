import { useState } from "react";
import "./Bills.css";

function Bills({ bills, markBillPaid }) {
  const [filter, setFilter] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [showPrintPreview, setShowPrintPreview] = useState(false);
  const [selectedBill, setSelectedBill] = useState(null);

  const filteredBills = bills.filter((bill) => {
    const matchesFilter =
      filter === "ALL" ||
      (filter === "PAID" && bill.status === "PAID") ||
      (filter === "UNPAID" && bill.status === "UNPAID");

    const matchesSearch =
      bill.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (bill.tableNumber && bill.tableNumber.toString().includes(searchTerm));

    return matchesFilter && matchesSearch;
  });

  const totalAmount = bills.reduce((sum, bill) => sum + bill.total, 0);
  const paidAmount = bills
    .filter((b) => b.status === "PAID")
    .reduce((sum, bill) => sum + bill.total, 0);
  const unpaidAmount = bills
    .filter((b) => b.status === "UNPAID")
    .reduce((sum, bill) => sum + bill.total, 0);

  const handlePrintBill = (bill) => {
    setSelectedBill(bill);
    setShowPrintPreview(true);
  };

  const handleConfirmPrint = () => {
    // Mark bill as paid when printing
    markBillPaid(selectedBill.id);
    setShowPrintPreview(false);
    setSelectedBill(null);

    // Trigger browser print dialog
    window.print();
  };

  // Calculate tax (assuming 5% GST)
  const calculateTax = (subtotal) => {
    return (subtotal * 0.05).toFixed(2);
  };

  return (
    <div className="bills-page">
      <div className="bills-header">
        <div>
          <h1>Bills Management</h1>
          <p className="bills-subtitle">View and manage all customer bills</p>
        </div>
      </div>

      <div className="bills-stats">
        <div className="stat-box">
          <div className="stat-label">Total Bills</div>
          <div className="stat-value">{bills.length}</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Total Amount</div>
          <div className="stat-value">₹{totalAmount}</div>
        </div>
        <div className="stat-box paid">
          <div className="stat-label">Paid Amount</div>
          <div className="stat-value">₹{paidAmount}</div>
        </div>
        <div className="stat-box unpaid">
          <div className="stat-label">Unpaid Amount</div>
          <div className="stat-value">₹{unpaidAmount}</div>
        </div>
      </div>

      <div className="bills-controls">
        <div className="search-box">
          <input
            type="text"
            className="search-input"
            placeholder="Search by customer name or table number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-tabs">
          <button
            className={`filter-tab ${filter === "ALL" ? "active" : ""}`}
            onClick={() => setFilter("ALL")}
          >
            All Bills
          </button>
          <button
            className={`filter-tab ${filter === "PAID" ? "active" : ""}`}
            onClick={() => setFilter("PAID")}
          >
            Paid
          </button>
          <button
            className={`filter-tab ${filter === "UNPAID" ? "active" : ""}`}
            onClick={() => setFilter("UNPAID")}
          >
            Unpaid
          </button>
        </div>
      </div>

      <div className="bills-table-container">
        {filteredBills.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📄</div>
            <p>No bills found</p>
            <small>
              {searchTerm
                ? "Try adjusting your search"
                : "Bills will appear here once created"}
            </small>
          </div>
        ) : (
          <table className="bills-table">
            <thead>
              <tr>
                <th>Table Number</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredBills.map((bill) => (
                <tr key={bill.id}>
                  <td className="table-number">Table #{bill.tableNumber || bill.id}</td>
                  <td className="customer-name">{bill.customer}</td>
                  <td className="bill-date">{bill.date}</td>
                  <td className="bill-amount">₹{bill.total}</td>
                  <td>
                    <span className={`status-badge ${bill.status.toLowerCase()}`}>
                      {bill.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="print-btn"
                        onClick={() => handlePrintBill(bill)}
                      >
                        🖨️ Print
                      </button>
                      {bill.status !== "PAID" && (
                        <button
                          className="pay-btn"
                          onClick={() => markBillPaid(bill.id)}
                        >
                          ✓ Mark Paid
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Print Preview Modal */}
      {showPrintPreview && selectedBill && (
        <div className="modal-overlay" onClick={() => setShowPrintPreview(false)}>
          <div className="print-preview-modal" onClick={(e) => e.stopPropagation()}>
            <div className="preview-header">
              <h2>Bill Preview</h2>
              <button className="close-btn" onClick={() => setShowPrintPreview(false)}>
                ✕
              </button>
            </div>

            <div className="bill-preview-content">
              <div className="bill-header-section">
                <h1>MIDTOWN CAFE</h1>
                <p>Invoice</p>
              </div>

              <div className="bill-info-section">
                <div className="info-row">
                  <span className="info-label">Table Number:</span>
                  <span className="info-value">#{selectedBill.tableNumber || selectedBill.id}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Customer:</span>
                  <span className="info-value">{selectedBill.customer}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Date:</span>
                  <span className="info-value">{selectedBill.date}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Bill ID:</span>
                  <span className="info-value">#{selectedBill.id}</span>
                </div>
              </div>

              <div className="items-section">
                <h3>Order Details</h3>
                <table className="items-table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedBill.items && selectedBill.items.length > 0 ? (
                      selectedBill.items.map((item, index) => (
                        <tr key={index}>
                          <td>{item.name}</td>
                          <td>₹{item.price}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="2" style={{ textAlign: 'center', color: '#9ca3af' }}>
                          No items available
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="totals-section">
                <div className="total-row">
                  <span>Subtotal:</span>
                  <span>₹{selectedBill.total}</span>
                </div>
                <div className="total-row">
                  <span>GST (5%):</span>
                  <span>₹{calculateTax(selectedBill.total)}</span>
                </div>
                <div className="total-row grand-total">
                  <span>Grand Total:</span>
                  <span>₹{(parseFloat(selectedBill.total) + parseFloat(calculateTax(selectedBill.total))).toFixed(2)}</span>
                </div>
              </div>

              <div className="bill-footer-section">
                <p>Thank you for dining with us!</p>
                <p className="footer-note">Please visit again</p>
              </div>
            </div>

            <div className="preview-actions">
              <button className="cancel-btn" onClick={() => setShowPrintPreview(false)}>
                Cancel
              </button>
              <button className="confirm-print-btn" onClick={handleConfirmPrint}>
                Confirm & Print
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Bills;
