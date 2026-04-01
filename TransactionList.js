import React, { useState } from "react";

function TransactionList({ data }) {
  const [search, setSearch] = useState("");

  const filtered = data.filter(t =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Transactions</h2>

      <input
        placeholder="Search..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filtered.map(t => (
          <li key={t.id}>
            ₹{t.amount} - {t.category} - {t.type}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TransactionList;

