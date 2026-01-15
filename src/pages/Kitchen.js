import { useState } from "react";
import "./Kitchen.css";

function Kitchen({ orders, updateOrderStatus }) {
    const [filter, setFilter] = useState("ALL");

    const filteredOrders = orders.filter((order) => {
        if (filter === "ALL") return true;
        return order.status === filter;
    });

    const getStatusClass = (status) => {
        switch (status) {
            case "PENDING":
                return "pending";
            case "ACCEPTED":
                return "accepted";
            case "COMPLETED":
                return "completed";
            default:
                return "";
        }
    };

    return (
        <div className="kitchen-page">
            <div className="kitchen-header">
                <div>
                    <h1>Kitchen Orders</h1>
                    <p className="kitchen-subtitle">Manage and track order preparation</p>
                </div>
            </div>

            <div className="kitchen-stats">
                <div className="stat-box">
                    <div className="stat-label">Total Orders</div>
                    <div className="stat-value">{orders.length}</div>
                </div>
                <div className="stat-box warning">
                    <div className="stat-label">Pending</div>
                    <div className="stat-value">
                        {orders.filter((o) => o.status === "PENDING").length}
                    </div>
                </div>
                <div className="stat-box info">
                    <div className="stat-label">In Progress</div>
                    <div className="stat-value">
                        {orders.filter((o) => o.status === "ACCEPTED").length}
                    </div>
                </div>
                <div className="stat-box success">
                    <div className="stat-label">Completed</div>
                    <div className="stat-value">
                        {orders.filter((o) => o.status === "COMPLETED").length}
                    </div>
                </div>
            </div>

            <div className="kitchen-controls">
                <div className="filter-tabs">
                    <button
                        className={`filter-tab ${filter === "ALL" ? "active" : ""}`}
                        onClick={() => setFilter("ALL")}
                    >
                        All Orders
                    </button>
                    <button
                        className={`filter-tab ${filter === "PENDING" ? "active" : ""}`}
                        onClick={() => setFilter("PENDING")}
                    >
                        Pending
                    </button>
                    <button
                        className={`filter-tab ${filter === "ACCEPTED" ? "active" : ""}`}
                        onClick={() => setFilter("ACCEPTED")}
                    >
                        In Progress
                    </button>
                    <button
                        className={`filter-tab ${filter === "COMPLETED" ? "active" : ""}`}
                        onClick={() => setFilter("COMPLETED")}
                    >
                        Completed
                    </button>
                </div>
            </div>

            <div className="orders-grid">
                {filteredOrders.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">🍽️</div>
                        <p>No orders found</p>
                        <small>Orders will appear here when customers place them</small>
                    </div>
                ) : (
                    filteredOrders.map((order) => (
                        <div key={order.id} className={`order-card ${getStatusClass(order.status)}`}>
                            <div className="order-header">
                                <div className="order-info">
                                    <h3 className="order-number">Order #{order.id}</h3>
                                    <p className="customer-name">Customer: {order.customer}</p>
                                </div>
                                <span className={`status-badge ${getStatusClass(order.status)}`}>
                                    {order.status}
                                </span>
                            </div>

                            <div className="order-items">
                                <h4>Items:</h4>
                                <ul className="items-list">
                                    {order.items.map((item, index) => (
                                        <li key={index} className="item-row">
                                            <span className="item-name">{item.name}</span>
                                            <span className="item-price">₹{item.price}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="order-footer">
                                <div className="order-total">
                                    <span className="total-label">Total:</span>
                                    <span className="total-amount">₹{order.total}</span>
                                </div>

                                <div className="order-actions">
                                    {order.status === "PENDING" && (
                                        <button
                                            className="action-btn accept"
                                            onClick={() => updateOrderStatus(order.id, "ACCEPTED")}
                                        >
                                            Accept Order
                                        </button>
                                    )}
                                    {order.status === "ACCEPTED" && (
                                        <button
                                            className="action-btn complete"
                                            onClick={() => updateOrderStatus(order.id, "COMPLETED")}
                                        >
                                            Mark Complete
                                        </button>
                                    )}
                                    {order.status === "COMPLETED" && (
                                        <div className="completed-badge">✓ Completed</div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Kitchen;
