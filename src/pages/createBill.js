import { useState } from "react";

function CreateBill({ products, createBill }) {
  const [customer, setCustomer] = useState("");
  const [cart, setCart] = useState([]);

  const addItem = (product) => {
    setCart([...cart, product]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <h2>Create Bill</h2>

      <div className="card">
        <input
          placeholder="Customer Name"
          value={customer}
          onChange={(e) => setCustomer(e.target.value)}
        />

        <h4>Add Items</h4>
        {products.map((p) => (
          <button
            key={p.id}
            style={{ marginRight: "10px" }}
            onClick={() => addItem(p)}
          >
            {p.name} ₹{p.price}
          </button>
        ))}

        <p><strong>Total:</strong> ₹{total}</p>

        <button
          className="primary"
          onClick={() => {
            createBill(customer, cart, total);
            setCustomer("");
            setCart([]);
          }}
        >
          Save Bill
        </button>
      </div>
    </>
  );
}

export default CreateBill;

