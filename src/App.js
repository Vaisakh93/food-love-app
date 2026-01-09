import React, { useState } from "react";

function App() {
  // Step 1: list of foods
  const favoriteFoods = ["Pizza", "Burger", "Pasta", "Ice Cream"];

  // Step 2: message state
  const [message, setMessage] = useState("Select a food that you love!");

  // Step 3: function when button is clicked
  const showLove = (food) => {
    setMessage("I love " + food + "!");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>My Favorite Foods</h2>

      <ul style={{ listStyleType: "none" }}>
        {favoriteFoods.map((food, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            {food}
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => showLove(food)}
            >
              Love it ❤️
            </button>
          </li>
        ))}
      </ul>

      <p style={{ fontWeight: "bold" }}>
        {message}
      </p>
    </div>
  );
}

export default App;
