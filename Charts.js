import React from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

function Charts({ data }) {
  const chartData = [
    {
      name: "Income",
      value: data.filter(t => t.type === "income")
        .reduce((a, b) => a + b.amount, 0)
    },
    {
      name: "Expense",
      value: data.filter(t => t.type === "expense")
        .reduce((a, b) => a + b.amount, 0)
    }
  ];

  return (
    <PieChart width={300} height={300}>
      <Pie data={chartData} dataKey="value" outerRadius={100}>
        <Cell />
        <Cell />
      </Pie>
      <Tooltip />
    </PieChart>
  );
}

export default Charts;