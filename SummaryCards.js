import React from "react";

function SummaryCards({ data }) {
  const income = data.filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = data.filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <div>Balance: ₹{income - expense}</div>
      <div>Income: ₹{income}</div>
      <div>Expense: ₹{expense}</div>
    </div>
  );
}

export default SummaryCards;