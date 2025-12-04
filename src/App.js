import React from "react";
import "./App.css"; // CSS import

function App() {
  const fruits = ["Mango", "Banana", "Apple", "Orange", "Grapes"];

  return (
    <div className="container">
      <h2>Fruit List</h2>
      <ul className="fruit-list">
        {fruits.map((fruit, index) => (
          <li key={index} className="fruit-item">
            {fruit}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
