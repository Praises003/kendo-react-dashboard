import React, { useState } from "react";
import { TabStrip, TabStripTab } from "@progress/kendo-react-layout";

import EmployeesTab from "./components/EmployeesTab";
import AnalyticsTab from "./components/AnalyticsTab";
import ScheduleTab from "./components/ScheduleTab";
import TasksTab from "./components/TasksTab";

function App() {
  const [selected, setSelected] = useState(0);

  return (
    <div style={{
  padding: "20px",
  width: "100%",
  maxWidth: "1280px",
  margin: "0 auto",
  boxSizing: "border-box",
}}>
  <h2 style={{ textAlign: "left" }}>Employee Management Dashboard</h2>
  <TabStrip
    selected={selected}
    onSelect={e => setSelected(e.selected)}
    style={{ width: "100%" }} // ✅ ensure TabStrip stretches
  >
    <TabStripTab title="Employees">
      <EmployeesTab />
    </TabStripTab>
    <TabStripTab title="Analytics">
      <AnalyticsTab />
    </TabStripTab>
    <TabStripTab title="Schedule">
      <ScheduleTab />
    </TabStripTab>
    <TabStripTab title="Tasks">
      <TasksTab />
    </TabStripTab>
  </TabStrip>
</div>

  );
}

export default App;
