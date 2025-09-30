import React from "react";

const basePrices = {
  Small: 199,
  Medium: 299,
  Large: 399,
};

const toppingPrices = {
  Cheese: 50,
  Olives: 40,
  Mushrooms: 60,
};

function BillSummary({ orders }) {
  const total = orders.reduce((acc, order) => {
    const basePrice = basePrices[order.size] * order.quantity;
    const toppingsCost =
      order.toppings.reduce((sum, t) => sum + toppingPrices[t], 0) *
      order.quantity;
    return acc + basePrice + toppingsCost;
  }, 0);

  return (
    <div className="card bill-card">
      <h2>Bill Summary</h2>
      {orders.length === 0 ? (
        <p>No pizzas ordered yet.</p>
      ) : (
        <ul>
          {orders.map((order, index) => (
            <li key={index}>
              {order.quantity} x {order.size} {order.pizzaType}  
              ({order.toppings.join(", ") || "No toppings"}) - ₹
              {basePrices[order.size] * order.quantity +
                order.toppings.reduce((sum, t) => sum + toppingPrices[t], 0) *
                  order.quantity}
            </li>
          ))}
        </ul>
      )}
      <h3>Total: ₹{total}</h3>
    </div>
  );
}

export default BillSummary;


