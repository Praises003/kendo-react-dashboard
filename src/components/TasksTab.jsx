import React, { useState } from "react";
import { Form, Field } from "@progress/kendo-react-form";
import { Input } from "@progress/kendo-react-inputs";
import { DropDownList } from "@progress/kendo-react-dropdowns";
import { DatePicker } from "@progress/kendo-react-dateinputs";
import { Button } from "@progress/kendo-react-buttons";
import { Grid, GridColumn } from "@progress/kendo-react-grid";
import {
  Notification,
  NotificationGroup,
} from "@progress/kendo-react-notification";


const priorities = ["Low", "Medium", "High"];

const TasksTab = () => {
  const [tasks, setTasks] = useState([]);
  const [showNotification, setShowNotification] = useState(false);

  const handleSubmit = (dataItem) => {
    const newTask = {
      id: tasks.length + 1,
      title: dataItem.title,
      priority: dataItem.priority,
      dueDate: dataItem.dueDate,
    };
    setTasks([...tasks, newTask]);
    setShowNotification(true);

    // hide notification after 2s
    setTimeout(() => setShowNotification(false), 2000);
  };

  return (
    <div className="tasks-container">
      {/* Task Form */}
      <div className="task-card">
        <h2 className="task-title">Add New Task</h2>

        <Form
          onSubmit={handleSubmit}
          render={(formRenderProps) => (
            <form onSubmit={formRenderProps.onSubmit} className="task-form">
              <Field
                name="title"
                component={Input}
                label="Task Title"
                validator={(value) => (!value ? "Title is required" : "")}
              />

              <Field
                name="priority"
                component={DropDownList}
                label="Priority"
                data={priorities}
                validator={(value) => (!value ? "Priority is required" : "")}
              />

              <Field
                name="dueDate"
                component={DatePicker}
                label="Due Date"
                validator={(value) => (!value ? "Due Date is required" : "")}
              />

              <div className="form-actions">
                <Button type="submit" themeColor="primary">
                  Add Task
                </Button>
              </div>
            </form>
          )}
        />

        {/* Notification */}
        {showNotification && (
          <NotificationGroup style={{ position: "absolute", top: 20, right: 20 }}>
            <Notification type={{ style: "success", icon: true }} closable={false}>
              Task added successfully!
            </Notification>
          </NotificationGroup>
        )}
      </div>

      {/* Task List */}
      <div className="task-card">
        <h2 className="task-title">Task List</h2>
        <Grid data={tasks} style={{ height: "400px", width: "100%" }}>
          <GridColumn field="id" title="ID" width="60px" />
          <GridColumn field="title" title="Task Title" />
          <GridColumn field="priority" title="Priority" />
          <GridColumn field="dueDate" title="Due Date" format="{0:d}" />
        </Grid>
      </div>
    </div>
  );
};

export default TasksTab;
