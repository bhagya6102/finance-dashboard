import React from "react";

function Insights({ data }) {
  const expenses = data.filter(t => t.type === "expense");

  const highest = expenses.length
    ? expenses.reduce((a, b) => (a.amount > b.amount ? a : b))
    : null;

  return (
    <div>
      <h2>Insights</h2>
      {highest && (
        <p>Highest Expense: {highest.category} ₹{highest.amount}</p>
      )}
    </div>
  );
}

export default Insights;