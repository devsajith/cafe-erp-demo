import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Stock from "./pages/Stock";
import CreateBill from "./pages/createBill";
import Bills from "./pages/bills";
import Kitchen from "./pages/Kitchen";
import Expenses from "./pages/Expenses";
import Reports from "./pages/Reports";


function App() {
  const [page, setPage] = useState("dashboard");

  const [products, setProducts] = useState([
    { id: 1, name: "Coffee", price: 50, stock: 20 },
    { id: 2, name: "Tea", price: 30, stock: 15 },
    { id: 3, name: "Snack", price: 40, stock: 10 }
  ]);

  const [sales, setSales] = useState(0);
  const [orders, setOrders] = useState([]);
  const [bills, setBills] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [stockHistory, setStockHistory] = useState([]);



  const sellItem = (id) => {
    setProducts(prev =>
      prev.map(p =>
        p.id === id && p.stock > 0
          ? { ...p, stock: p.stock - 1 }
          : p
      )
    );

    const item = products.find(p => p.id === id);
    if (item && item.stock > 0) {
      setOrders(prev => [
        ...prev,
        {
          id: Date.now(),
          itemId: id,
          name: item.name,
          total: item.price,
          status: "SOLD"
        }
      ]);
    }
  };


  const createBill = (customer, items, total) => {
    const newBill = {
      id: bills.length + 1,
      customer,
      items,
      total,
      status: "UNPAID",
      date: new Date().toLocaleDateString()
    };
    setBills(prevBills => [...prevBills, newBill]);
    // decrement stock for items in the bill
    decrementStockForItems(items);
  };

  const markBillPaid = (id) => {
    // Find the bill first
    const billToPay = bills.find(b => b.id === id && b.status !== "PAID");

    if (billToPay) {
      // Update bill status
      setBills(prevBills =>
        prevBills.map(b =>
          b.id === id && b.status !== "PAID"
            ? { ...b, status: "PAID" }
            : b
        )
      );

      // Update sales separately
      setSales(prevSales => prevSales + billToPay.total);
    }
  };

  const confirmOrder = (customer, cart, tableNumber) => {
    if (!cart || cart.length === 0) return;

    const total = cart.reduce((sum, i) => sum + i.price, 0);

    const newOrder = {
      id: Date.now(),
      customer,
      items: cart,
      total,
      status: "PENDING",
      tableNumber
    };

    const newBill = {
      id: Date.now(),
      orderId: newOrder.id,
      customer,
      items: cart,
      total,
      status: "UNPAID",
      date: new Date().toLocaleDateString(),
      tableNumber
    };

    setOrders(prevOrders => [...prevOrders, newOrder]);
    setBills(prevBills => [...prevBills, newBill]);
    // decrement stock for items in the confirmed order
    decrementStockForItems(cart);
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const addExpense = (expense) => {
    setExpenses(prevExpenses => [...prevExpenses, expense]);
  };

  const deleteExpense = (expenseId) => {
    setExpenses(prevExpenses => prevExpenses.filter(exp => exp.id !== expenseId));
  };

  const addVendor = (vendor) => {
    const newVendor = {
      id: Date.now(),
      ...vendor
    };
    setVendors(prevVendors => [...prevVendors, newVendor]);
  };

  const updateStock = (productId, newStock, reason) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const oldStock = product.stock;
    const action = newStock > oldStock ? "add" : "remove";
    const quantity = Math.abs(newStock - oldStock);

    // Update product stock
    setProducts(prevProducts =>
      prevProducts.map(p =>
        p.id === productId ? { ...p, stock: newStock } : p
      )
    );

    // Add to stock history
    const historyEntry = {
      id: Date.now(),
      productName: product.name,
      action,
      quantity,
      reason,
      date: new Date().toLocaleDateString()
    };
    setStockHistory(prevHistory => [historyEntry, ...prevHistory]);
  };

  // helper: decrement stock counts for given list of items
  function decrementStockForItems(items) {
    if (!items || items.length === 0) return;
    const counts = items.reduce((acc, it) => {
      if (!it || !it.id) return acc;
      acc[it.id] = (acc[it.id] || 0) + 1;
      return acc;
    }, {});

    setProducts(prev => prev.map(p => {
      const dec = counts[p.id] || 0;
      if (!dec) return p;
      return { ...p, stock: Math.max(0, p.stock - dec) };
    }));
  }


  return (
    <>
      <Header />
      <Navbar setPage={setPage} />

      <div className="container">
        {page === "dashboard" && <Dashboard sales={sales} orders={orders} products={products} bills={bills} expenses={expenses} />}
        {page === "orders" && (<Orders products={products} confirmOrder={confirmOrder} />)}
        {page === "stock" && <Stock products={products} vendors={vendors} addVendor={addVendor} updateStock={updateStock} stockHistory={stockHistory} />}
        {page === "bills" && <Bills bills={bills} markBillPaid={markBillPaid} />}
        {page === "kitchen" && <Kitchen orders={orders} updateOrderStatus={updateOrderStatus} />}
        {page === "expenses" && <Expenses expenses={expenses} addExpense={addExpense} deleteExpense={deleteExpense} />}
        {page === "reports" && <Reports sales={sales} expenses={expenses} bills={bills} />}

        {page === "createBill" && (<CreateBill products={products} createBill={createBill} />)}
      </div>
    </>
  );
}

export default App;
