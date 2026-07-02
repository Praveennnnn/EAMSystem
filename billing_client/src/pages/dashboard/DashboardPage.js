import React from "react";
import PageFrame from "../PageFrame";
import { useSelector } from "react-redux";

const DashboardPage = () => {
  const user = useSelector((state) => state.auth.user);

  return (
    <PageFrame
      eyebrow="Welcome"
      title="Employee Management Dashboard"
      description="Manage your employees efficiently from this centralized dashboard."
    >
      <div className="content-grid">
        <div style={{ padding: "2rem", background: "white", borderRadius: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
          <h3>Welcome, {user?.name}!</h3>
          <p style={{ marginTop: "1rem", color: "#666" }}>
            Use the sidebar to navigate through the application.
          </p>
          <ul style={{ marginTop: "1rem", color: "#666", lineHeight: "1.8" }}>
            <li><strong>Dashboard:</strong> View system overview</li>
            <li><strong>Add User:</strong> Create new employee records</li>
          </ul>
        </div>
      </div>
    </PageFrame>
  );
};

export default DashboardPage;
