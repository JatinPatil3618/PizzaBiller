import React, { useState } from "react";
import PizzaForm from "./components/PizzaForm";
import BillSummary from "./components/BillSummary";
import "./App.css";

function App() {
  const [orders, setOrders] = useState([]);

  const addOrder = (order) => {
    setOrders([...orders, order]);
  };

  return (
    <div className="app">
      <h1>🍕 Pizza Biller</h1>
      <div className="container">
        <PizzaForm addOrder={addOrder} />
        <BillSummary orders={orders} />
      </div>
    </div>
  );
}

export default App;



