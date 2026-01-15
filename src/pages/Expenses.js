import { useState } from "react";
import "./Expenses.css";

function Expenses({ expenses, addExpense, deleteExpense }) {
    const [showAddForm, setShowAddForm] = useState(false);
    const [expenseType, setExpenseType] = useState("controlled");
    const [category, setCategory] = useState("");
    const [amount, setAmount] = useState("");
    const [description, setDescription] = useState("");
    const [filter, setFilter] = useState("ALL");

    const handleAddExpense = () => {
        if (!category || !amount) {
            alert("Please fill in all required fields");
            return;
        }

        const newExpense = {
            id: Date.now(),
            type: expenseType,
            category,
            amount: parseFloat(amount),
            description,
            date: new Date().toLocaleDateString(),
            timestamp: Date.now()
        };

        addExpense(newExpense);
        setCategory("");
        setAmount("");
        setDescription("");
        setShowAddForm(false);
    };

    const filteredExpenses = expenses.filter((exp) => {
        if (filter === "ALL") return true;
        return exp.type === filter.toLowerCase();
    });

    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const controlledTotal = expenses
        .filter((e) => e.type === "controlled")
        .reduce((sum, exp) => sum + exp.amount, 0);
    const uncontrolledTotal = expenses
        .filter((e) => e.type === "uncontrolled")
        .reduce((sum, exp) => sum + exp.amount, 0);

    return (
        <div className="expenses-page">
            <div className="expenses-header">
                <div>
                    <h1>Expense Management</h1>
                    <p className="expenses-subtitle">Track and manage all business expenses</p>
                </div>
                <button className="add-expense-btn" onClick={() => setShowAddForm(true)}>
                    + Add Expense
                </button>
            </div>

            <div className="expense-stats">
                <div className="stat-box">
                    <div className="stat-label">Total Expenses</div>
                    <div className="stat-value">₹{totalExpenses}</div>
                </div>
                <div className="stat-box controlled">
                    <div className="stat-label">Controlled Expenses</div>
                    <div className="stat-value">₹{controlledTotal}</div>
                </div>
                <div className="stat-box uncontrolled">
                    <div className="stat-label">Uncontrolled Expenses</div>
                    <div className="stat-value">₹{uncontrolledTotal}</div>
                </div>
                <div className="stat-box">
                    <div className="stat-label">Total Entries</div>
                    <div className="stat-value">{expenses.length}</div>
                </div>
            </div>

            {showAddForm && (
                <div className="modal-overlay" onClick={() => setShowAddForm(false)}>
                    <div className="expense-form" onClick={(e) => e.stopPropagation()}>
                        <h2>Add New Expense</h2>

                        <div className="form-group">
                            <label>Expense Type</label>
                            <select
                                value={expenseType}
                                onChange={(e) => setExpenseType(e.target.value)}
                            >
                                <option value="controlled">Controlled</option>
                                <option value="uncontrolled">Uncontrolled</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Category</label>
                            <select value={category} onChange={(e) => setCategory(e.target.value)}>
                                <option value="">Select Category</option>
                                {expenseType === "controlled" ? (
                                    <>
                                        <option value="Rent">Rent</option>
                                        <option value="Salaries">Salaries</option>
                                        <option value="Utilities">Utilities</option>
                                        <option value="Insurance">Insurance</option>
                                    </>
                                ) : (
                                    <>
                                        <option value="Repairs">Repairs</option>
                                        <option value="Supplies">Supplies</option>
                                        <option value="Marketing">Marketing</option>
                                        <option value="Miscellaneous">Miscellaneous</option>
                                    </>
                                )}
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Amount (₹)</label>
                            <input
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                placeholder="Enter amount"
                            />
                        </div>

                        <div className="form-group">
                            <label>Description (Optional)</label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Add notes or description"
                                rows="3"
                            />
                        </div>

                        <div className="form-actions">
                            <button className="cancel-btn" onClick={() => setShowAddForm(false)}>
                                Cancel
                            </button>
                            <button className="submit-btn" onClick={handleAddExpense}>
                                Add Expense
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="expenses-controls">
                <div className="filter-tabs">
                    <button
                        className={`filter-tab ${filter === "ALL" ? "active" : ""}`}
                        onClick={() => setFilter("ALL")}
                    >
                        All Expenses
                    </button>
                    <button
                        className={`filter-tab ${filter === "CONTROLLED" ? "active" : ""}`}
                        onClick={() => setFilter("CONTROLLED")}
                    >
                        Controlled
                    </button>
                    <button
                        className={`filter-tab ${filter === "UNCONTROLLED" ? "active" : ""}`}
                        onClick={() => setFilter("UNCONTROLLED")}
                    >
                        Uncontrolled
                    </button>
                </div>
            </div>

            <div className="expenses-table-container">
                {filteredExpenses.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">💰</div>
                        <p>No expenses recorded</p>
                        <small>Click "Add Expense" to start tracking</small>
                    </div>
                ) : (
                    <table className="expenses-table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Type</th>
                                <th>Category</th>
                                <th>Description</th>
                                <th>Amount</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredExpenses.map((expense) => (
                                <tr key={expense.id}>
                                    <td className="expense-date">{expense.date}</td>
                                    <td>
                                        <span className={`type-badge ${expense.type}`}>
                                            {expense.type}
                                        </span>
                                    </td>
                                    <td className="expense-category">{expense.category}</td>
                                    <td className="expense-description">
                                        {expense.description || "-"}
                                    </td>
                                    <td className="expense-amount">₹{expense.amount}</td>
                                    <td>
                                        <button
                                            className="delete-btn"
                                            onClick={() => deleteExpense(expense.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

export default Expenses;
