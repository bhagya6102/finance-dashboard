import React, { useState } from "react";
import Dashboard from "./components/Dashboard";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import Insights from "./components/Insights";

function App() {
  const [transactions, setTransactions] = useState([
    { id: 1, amount: 5000, category: "Salary", type: "income" },
    { id: 2, amount: 200, category: "Food", type: "expense" }
  ]);

  const addTransaction = (newTransaction) => {
    setTransactions([...transactions, { ...newTransaction, id: Date.now() }]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>💰 Finance Dashboard</h1>

      <Dashboard data={transactions} />
      <TransactionForm addTransaction={addTransaction} />
      <TransactionList data={transactions} />
      <Insights data={transactions} />
    </div>
  );
}

export default App;