import React, { useState } from "react";
import {
  Scheduler,
  DayView,
  WeekView,
  MonthView,
} from "@progress/kendo-react-scheduler";

// Example events
const sampleData = [
  {
    id: 1,
    start: new Date("2025-09-14T09:00:00"),
    end: new Date("2025-09-14T10:30:00"),
    title: "Team Meeting",
  },
  {
    id: 2,
    start: new Date("2025-09-15T13:00:00"),
    end: new Date("2025-09-15T14:00:00"),
    title: "Client Presentation",
  },
];

const SchedulerTab = () => {
  const [data, setData] = useState(sampleData);

  return (
    <div className="scheduler-container">
      <Scheduler
        data={data}
        defaultDate={new Date("2025-09-14")}
        height={600}
      >
        <DayView />
        <WeekView />
        <MonthView />
      </Scheduler>
    </div>
  );
};

export default SchedulerTab;
