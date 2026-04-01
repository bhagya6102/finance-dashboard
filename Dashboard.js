import React from "react";
import SummaryCards from "./SummaryCards";
import Charts from "./Charts";

function Dashboard({ data }) {
  return (
    <div>
      <SummaryCards data={data} />
      <Charts data={data} />
    </div>
  );
}

export default Dashboard;


