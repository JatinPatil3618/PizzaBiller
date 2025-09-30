import React, { useState } from "react";

function PizzaForm({ addOrder }) {
  const [pizzaType, setPizzaType] = useState("");
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [toppings, setToppings] = useState([]);

  const handleToppingChange = (topping) => {
    setToppings((prev) =>
      prev.includes(topping)
        ? prev.filter((t) => t !== topping)
        : [...prev, topping]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!pizzaType || !size || quantity < 1) {
      alert("Please fill all fields correctly");
      return;
    }
    addOrder({ pizzaType, size, quantity, toppings });
    setPizzaType("");
    setSize("");
    setQuantity(1);
    setToppings([]);
  };

  return (
    <div className="card">
      <h2>Order Your Pizza</h2>
      {pizzaType && (
        <img
          src={`/images/${pizzaType.toLowerCase()}.jpg`}
          alt={pizzaType}
          style={{ width: "100%", borderRadius: "10px", marginBottom: "10px" }}
        />
      )}
      <form onSubmit={handleSubmit} className="pizza-form">
        <label>Pizza Type</label>
        <select value={pizzaType} onChange={(e) => setPizzaType(e.target.value)}>
          <option value="">Select</option>
          <option value="Margherita">Margherita</option>
          <option value="Pepperoni">Pepperoni</option>
          <option value="Veggie">Veggie</option>
        </select>

        <label>Size</label>
        <select value={size} onChange={(e) => setSize(e.target.value)}>
          <option value="">Select</option>
          <option value="Small">Small (₹199)</option>
          <option value="Medium">Medium (₹299)</option>
          <option value="Large">Large (₹399)</option>
        </select>

        <label>Quantity</label>
        <input
          type="number"
          value={quantity}
          min="1"
          onChange={(e) => setQuantity(parseInt(e.target.value))}
        />

        <label>Toppings (extra)</label>
        <div className="toppings">
          <label>
            <input
              type="checkbox"
              checked={toppings.includes("Cheese")}
              onChange={() => handleToppingChange("Cheese")}
            />
            Cheese (+₹50)
          </label>
          <label>
            <input
              type="checkbox"
              checked={toppings.includes("Olives")}
              onChange={() => handleToppingChange("Olives")}
            />
            Olives (+₹40)
          </label>
          <label>
            <input
              type="checkbox"
              checked={toppings.includes("Mushrooms")}
              onChange={() => handleToppingChange("Mushrooms")}
            />
            Mushrooms (+₹60)
          </label>
        </div>

        <button type="submit">Add to Bill</button>
      </form>
    </div>
  );
}

export default PizzaForm;


