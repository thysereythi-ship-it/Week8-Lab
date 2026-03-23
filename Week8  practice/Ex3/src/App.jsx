import React, { useState } from "react";
import "./App.css"
export default function App() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    // Functional update (fixes "late by 1" issue)
    setCount((prevCount) => prevCount + 1);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Async Counter</h1>
      <h2>Count: {count}</h2>

      <button onClick={handleIncrement}>
        +1 (Reliable)
      </button>
    </div>
  );
}