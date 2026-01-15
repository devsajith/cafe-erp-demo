import { useState } from "react";
import "./Reports.css";

function Reports({ sales, expenses, bills }) {
    const [reportPeriod, setReportPeriod] = useState("daily");

    // Calculate totals
    const totalSales = sales;
    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const profit = totalSales - totalExpenses;
    const profitMargin = totalSales > 0 ? ((profit / totalSales) * 100).toFixed(2) : 0;

    // Bills breakdown
    const paidBills = bills.filter((b) => b.status === "PAID");
    const unpaidBills = bills.filter((b) => b.status === "UNPAID");
    const paidAmount = paidBills.reduce((sum, b) => sum + b.total, 0);
    const unpaidAmount = unpaidBills.reduce((sum, b) => sum + b.total, 0);

    // Expense breakdown
    const controlledExpenses = expenses
        .filter((e) => e.type === "controlled")
        .reduce((sum, exp) => sum + exp.amount, 0);
    const uncontrolledExpenses = expenses
        .filter((e) => e.type === "uncontrolled")
        .reduce((sum, exp) => sum + exp.amount, 0);

    // Category-wise expenses
    const expensesByCategory = expenses.reduce((acc, exp) => {
        acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
        return acc;
    }, {});

    const topExpenseCategories = Object.entries(expensesByCategory)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

    return (
        <div className="reports-page">
            <div className="reports-header">
                <div>
                    <h1>Sales & Profit Reports</h1>
                    <p className="reports-subtitle">Comprehensive business analytics and insights</p>
                </div>
            </div>

            <div className="report-period-selector">
                <button
                    className={`period-btn ${reportPeriod === "daily" ? "active" : ""}`}
                    onClick={() => setReportPeriod("daily")}
                >
                    Daily
                </button>
                <button
                    className={`period-btn ${reportPeriod === "weekly" ? "active" : ""}`}
                    onClick={() => setReportPeriod("weekly")}
                >
                    Weekly
                </button>
                <button
                    className={`period-btn ${reportPeriod === "monthly" ? "active" : ""}`}
                    onClick={() => setReportPeriod("monthly")}
                >
                    Monthly
                </button>
                <button
                    className={`period-btn ${reportPeriod === "yearly" ? "active" : ""}`}
                    onClick={() => setReportPeriod("yearly")}
                >
                    Yearly
                </button>
            </div>

            <div className="financial-summary">
                <div className="summary-card sales">
                    <div className="summary-icon">💰</div>
                    <div className="summary-content">
                        <div className="summary-label">Total Sales</div>
                        <div className="summary-value">₹{totalSales}</div>
                        <div className="summary-note">{reportPeriod} revenue</div>
                    </div>
                </div>

                <div className="summary-card expenses">
                    <div className="summary-icon">📊</div>
                    <div className="summary-content">
                        <div className="summary-label">Total Expenses</div>
                        <div className="summary-value">₹{totalExpenses}</div>
                        <div className="summary-note">{reportPeriod} costs</div>
                    </div>
                </div>

                <div className={`summary-card profit ${profit >= 0 ? "positive" : "negative"}`}>
                    <div className="summary-icon">{profit >= 0 ? "📈" : "📉"}</div>
                    <div className="summary-content">
                        <div className="summary-label">Net Profit/Loss</div>
                        <div className="summary-value">₹{profit}</div>
                        <div className="summary-note">
                            {profit >= 0 ? "Profit" : "Loss"} • {profitMargin}% margin
                        </div>
                    </div>
                </div>
            </div>

            <div className="reports-grid">
                <div className="report-card">
                    <div className="card-header">
                        <h3>Sales vs Expenses</h3>
                    </div>
                    <div className="comparison-chart">
                        <div className="comparison-item">
                            <div className="comparison-label">Sales</div>
                            <div className="comparison-bar-wrapper">
                                <div
                                    className="comparison-bar sales-bar"
                                    style={{
                                        width: `${totalSales > 0 ? 100 : 0}%`,
                                    }}
                                >
                                    <span className="bar-value">₹{totalSales}</span>
                                </div>
                            </div>
                        </div>
                        <div className="comparison-item">
                            <div className="comparison-label">Expenses</div>
                            <div className="comparison-bar-wrapper">
                                <div
                                    className="comparison-bar expense-bar"
                                    style={{
                                        width: `${totalSales > 0 ? (totalExpenses / totalSales) * 100 : 0}%`,
                                    }}
                                >
                                    <span className="bar-value">₹{totalExpenses}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="report-card">
                    <div className="card-header">
                        <h3>Bills Summary</h3>
                    </div>
                    <div className="bills-summary">
                        <div className="summary-row">
                            <span className="row-label">Total Bills</span>
                            <span className="row-value">{bills.length}</span>
                        </div>
                        <div className="summary-row">
                            <span className="row-label">Paid Bills</span>
                            <span className="row-value paid">{paidBills.length} (₹{paidAmount})</span>
                        </div>
                        <div className="summary-row">
                            <span className="row-label">Unpaid Bills</span>
                            <span className="row-value unpaid">{unpaidBills.length} (₹{unpaidAmount})</span>
                        </div>
                    </div>
                </div>

                <div className="report-card">
                    <div className="card-header">
                        <h3>Expense Breakdown</h3>
                    </div>
                    <div className="expense-breakdown">
                        <div className="breakdown-item">
                            <div className="breakdown-label">Controlled Expenses</div>
                            <div className="breakdown-value">₹{controlledExpenses}</div>
                            <div className="breakdown-percentage">
                                {totalExpenses > 0
                                    ? ((controlledExpenses / totalExpenses) * 100).toFixed(1)
                                    : 0}
                                %
                            </div>
                        </div>
                        <div className="breakdown-item">
                            <div className="breakdown-label">Uncontrolled Expenses</div>
                            <div className="breakdown-value">₹{uncontrolledExpenses}</div>
                            <div className="breakdown-percentage">
                                {totalExpenses > 0
                                    ? ((uncontrolledExpenses / totalExpenses) * 100).toFixed(1)
                                    : 0}
                                %
                            </div>
                        </div>
                    </div>
                </div>

                <div className="report-card">
                    <div className="card-header">
                        <h3>Top Expense Categories</h3>
                    </div>
                    <div className="category-list">
                        {topExpenseCategories.length > 0 ? (
                            topExpenseCategories.map(([category, amount]) => (
                                <div key={category} className="category-item">
                                    <span className="category-name">{category}</span>
                                    <span className="category-amount">₹{amount}</span>
                                </div>
                            ))
                        ) : (
                            <div className="no-data">No expense data available</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Reports;
