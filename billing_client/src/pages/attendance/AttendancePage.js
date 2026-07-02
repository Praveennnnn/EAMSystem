import React from "react";
import PageFrame from "../PageFrame";
import { useSelector } from "react-redux";

const AttendancePage = () => {
  const user = useSelector((state) => state.auth.user);

  return (
    <PageFrame
      eyebrow="Attendance"
      title="Attendance Management"
      description="View and manage your attendance records"
    >
      <div className="content-grid">
        <div style={{ 
          padding: "2rem", 
          background: "white", 
          borderRadius: "8px", 
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)" 
        }}>
          <h3>Welcome, {user?.name}!</h3>
          <p style={{ marginTop: "1rem", color: "#666" }}>
            Attendance module is coming soon. You'll be able to:
          </p>
          <ul style={{ marginTop: "1rem", color: "#666", lineHeight: "1.8" }}>
            <li>View your attendance history</li>
            <li>Mark attendance (Check-in / Check-out)</li>
            <li>Request leave</li>
            <li>View leave balance</li>
            <li>Download attendance reports</li>
          </ul>
          
          <div style={{ 
            marginTop: "2rem", 
            padding: "1.5rem", 
            background: "#f0f4ff", 
            borderRadius: "8px",
            border: "1px solid #667eea"
          }}>
            <h4 style={{ margin: "0 0 0.5rem 0", color: "#667eea" }}>
              📅 Coming Soon
            </h4>
            <p style={{ margin: 0, color: "#4b5563" }}>
              This module is currently under development. Stay tuned for updates!
            </p>
          </div>
        </div>
      </div>
    </PageFrame>
  );
};

export default AttendancePage;
