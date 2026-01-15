import React from 'react';
import './DAshboard.css';

function Dashboard({ sales = 0, orders = [], products = [], bills = [], expenses = [] }) {
  const sampleProducts = products.length ? products : [
    { id: 1, name: 'Coffee', stock: 20 },
    { id: 2, name: 'Tea', stock: 15 },
    { id: 3, name: 'Snack', stock: 10 },
  ];

  const lowStock = sampleProducts.filter(p => p.stock <= 5);
  const latestBill = bills.length > 0 ? bills[bills.length - 1] : null;
  const totalBills = bills.length;
  const paidBills = bills.filter(b => b.status === 'PAID').length;
  const unpaidBills = bills.filter(b => b.status === 'UNPAID').length;

  // Calculate expenses and profit
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const profit = sales - totalExpenses;

  // Dummy data for top selling items
  const topSellingItems = [
    { name: 'Coffee', sales: 45 },
    { name: 'Tea', sales: 32 },
    { name: 'Snack', sales: 28 },
    { name: 'Juice', sales: 18 },
    { name: 'Sandwich', sales: 12 }
  ];
  const maxSales = Math.max(...topSellingItems.map(item => item.sales));

  return (
    <div className="dashboard-modern">
      <div className="dashboard-top">
        <div>
          <h1 className="dashboard-title">Dashboard</h1>
          <p className="dashboard-subtitle">Welcome back! Here's what's happening today</p>
        </div>
      </div>

      <div className="metrics-row">
        <div className="metric-card orange">
          <div className="metric-icon">₹</div>
          <div className="metric-content">
            <div className="metric-value">₹{sales}</div>
            <div className="metric-label">Today's Sales</div>
          </div>
        </div>

        <div className="metric-card red">
          <div className="metric-icon">💸</div>
          <div className="metric-content">
            <div className="metric-value">₹{totalExpenses}</div>
            <div className="metric-label">Total Expenses</div>
          </div>
        </div>

        <div className={`metric-card ${profit >= 0 ? 'green' : 'red'}`}>
          <div className="metric-icon">{profit >= 0 ? '📈' : '📉'}</div>
          <div className="metric-content">
            <div className="metric-value">₹{profit}</div>
            <div className="metric-label">{profit >= 0 ? 'Profit' : 'Loss'}</div>
          </div>
        </div>

        <div className="metric-card teal">
          <div className="metric-icon">⚠️</div>
          <div className="metric-content">
            <div className="metric-value">{lowStock.length}</div>
            <div className="metric-label">Low Stock Items</div>
          </div>
        </div>
      </div>

      <div className="content-grid">
        <div className="card-section">
          <div className="card-header">
            <h3>Latest Bill</h3>
          </div>
          <div className="card-body">
            {latestBill ? (
              <div className="bill-display">
                <div className="bill-item">
                  <span className="label">Bill Number</span>
                  <span className="value">#{latestBill.id}</span>
                </div>
                <div className="bill-item">
                  <span className="label">Customer</span>
                  <span className="value">{latestBill.customer}</span>
                </div>
                <div className="bill-item">
                  <span className="label">Amount</span>
                  <span className="value amount">₹{latestBill.total}</span>
                </div>
                <div className="bill-item">
                  <span className="label">Status</span>
                  <span className={`badge ${latestBill.status.toLowerCase()}`}>
                    {latestBill.status}
                  </span>
                </div>
                <div className="bill-item">
                  <span className="label">Date</span>
                  <span className="value">{latestBill.date}</span>
                </div>
              </div>
            ) : (
              <div className="empty-state">No bills created yet</div>
            )}
          </div>
        </div>

        <div className="card-section">
          <div className="card-header">
            <h3>Bill Summary</h3>
          </div>
          <div className="card-body">
            <div className="summary-stats">
              <div className="summary-item">
                <div className="summary-number total">{totalBills}</div>
                <div className="summary-label">Total</div>
              </div>
              <div className="summary-item">
                <div className="summary-number paid">{paidBills}</div>
                <div className="summary-label">Paid</div>
              </div>
              <div className="summary-item">
                <div className="summary-number unpaid">{unpaidBills}</div>
                <div className="summary-label">Unpaid</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="chart-section">
        <div className="card-header">
          <h3>Top Selling Items</h3>
          <span className="chart-subtitle">Based on recent sales</span>
        </div>
        <div className="chart-container">
          <div className="vertical-chart">
            {topSellingItems.map((item, index) => (
              <div key={index} className="chart-column">
                <div className="column-bar-wrapper">
                  <div
                    className="column-bar"
                    style={{ height: `${(item.sales / maxSales) * 100}%` }}
                  >
                    <span className="bar-value">{item.sales}</span>
                  </div>
                </div>
                <div className="column-label">{item.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="inventory-section">
        <div className="card-header">
          <h3>Inventory Overview</h3>
        </div>
        <div className="inventory-grid">
          {sampleProducts.map(p => (
            <div key={p.id} className="inventory-card">
              <div className="product-name">{p.name}</div>
              <div className="product-stock">
                <span className="stock-label">Stock:</span>
                <span className={`stock-value ${p.stock <= 5 ? 'low' : ''}`}>{p.stock}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
