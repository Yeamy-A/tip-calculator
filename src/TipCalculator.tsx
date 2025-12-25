import React, { useState } from "react";

const TipCalculator = () => {
  const [bill, setBill] = useState<string>("");
  const [tip, setTip] = useState<number | null>(null);

  const calculateTip = (percentage: number) => {
    const result = (parseFloat(bill) * percentage) / 100;
    setTip(result);
  };
  const handleReset = () => {
    setBill("");
    setTip(null);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Tip Calculator 📱</h3>

      <input
        type="number"
        value={bill}
        onChange={(e) => setBill(e.target.value)}
        placeholder="Enter the bill..."
        style={{ padding: "10px", marginTop: "10px" }}
      />

      <button onClick={() => calculateTip(10)}>10%</button>
      <button onClick={() => calculateTip(15)} style={{ marginLeft: "5px" }}>
        15%
      </button>
      <button onClick={() => calculateTip(20)} style={{ marginLeft: "10px" }}>
        20%
      </button>
      <button
        type="button"
        onClick={() => handleReset()}
        style={{ marginLeft: "30px", backgroundColor: "red", color: "white" }}
      >
        Reset
      </button>

      {tip !== null && (
        <h2 style={{ marginTop: "20px" }}>Tip is: ${tip.toFixed(2)}</h2>
      )}
    </div>
  );
};

export default TipCalculator;
