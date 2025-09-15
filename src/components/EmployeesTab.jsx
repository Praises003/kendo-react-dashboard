import React, { useState } from "react";
import { Grid, GridColumn } from "@progress/kendo-react-grid";
import { Button } from "@progress/kendo-react-buttons";
import { Dialog, DialogActionsBar } from "@progress/kendo-react-dialogs";
import { Notification, NotificationGroup } from "@progress/kendo-react-notification";
import { Input } from "@progress/kendo-react-inputs";
import { DropDownList } from "@progress/kendo-react-dropdowns";
import { DatePicker } from "@progress/kendo-react-dateinputs";

const initialEmployees = [
  { id: 1, name: "Alice Johnson", department: "HR", hireDate: new Date(2021, 5, 10) },
  { id: 2, name: "Bob Smith", department: "Engineering", hireDate: new Date(2020, 3, 22) },
];

const departments = ["HR", "Engineering", "Finance", "Marketing"];

function EmployeesTab() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [showDialog, setShowDialog] = useState(false);
  const [notification, setNotification] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    department: "",
    hireDate: null,
  });

  const handleAddEmployee = () => {
    setShowDialog(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.department || !formData.hireDate) {
      setNotification({ type: "error", message: "All fields are required!" });
      return;
    }

    const newEmployee = {
      id: employees.length + 1,
      ...formData,
    };

    setEmployees([...employees, newEmployee]);
    setFormData({ name: "", department: "", hireDate: null });
    setShowDialog(false);
    setNotification({ type: "success", message: "Employee added successfully!" });
  };

  const handleCancel = () => {
    setFormData({ name: "", department: "", hireDate: null });
    setShowDialog(false);
  };

  return (
  <div style={{ width: "100%", padding: "16px", display: "flex", justifyContent: "center" }}>
    <div style={{ width: "100%", maxWidth: "1200px", padding: "0 16px" }}>
      {/* Top row with button */}
      <div style={{ marginBottom: "16px", display: "flex", justifyContent: "flex-end" }}>
        <Button themeColor="primary" onClick={handleAddEmployee}>
          Add Employee
        </Button>
      </div>

      {/* Employees Grid */}
      <div style={{ width: "100%" }}>
        <Grid
          data={employees}
          style={{ height: "400px", width: "100%" }}
          resizable={true}
        >
          <GridColumn field="id" title="ID" width="60px" />
          <GridColumn field="name" title="Name" />
          <GridColumn field="department" title="Department" />
          <GridColumn
            field="hireDate"
            title="Hire Date"
            format="{0:MM/dd/yyyy}"
          />
        </Grid>
      </div>

      {/* Dialog & Notifications (unchanged) */}
      {showDialog && (
        <Dialog title="Add Employee" onClose={handleCancel}>
          {/* form fields here */}
          <DialogActionsBar>
            <Button onClick={handleCancel}>Cancel</Button>
            <Button themeColor="primary" onClick={handleSave}>
              Save
            </Button>
          </DialogActionsBar>
        </Dialog>
      )}

      <NotificationGroup style={{ position: "fixed", top: 20, right: 20 }}>
        {notification && (
          <Notification
            type={{ style: notification.type, icon: true }}
            closable={true}
            onClose={() => setNotification(null)}
          >
            {notification.message}
          </Notification>
        )}
      </NotificationGroup>
    </div>
  </div>
);


}

export default EmployeesTab;
