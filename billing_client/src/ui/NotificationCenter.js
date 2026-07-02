import React from "react";
import { useSelector } from "react-redux";
import SurfaceCard from "./SurfaceCard";

const NotificationCenter = ({ items }) => {
  const isOpen = useSelector((state) => state.auth.ui.notificationCenterOpen);

  return (
    <SurfaceCard
      title="Notification center"
      subtitle="Billing updates, stock changes, and account events"
    >
      <div className={`notification-list ${isOpen ? "is-open" : ""}`}>
        {items.map((item) => (
          <div key={item.id} className="notification-item">
            <div>
              <strong>{item.title}</strong>
              <p>{item.message}</p>
            </div>
            <span>{item.time}</span>
          </div>
        ))}
      </div>
    </SurfaceCard>
  );
};

export default NotificationCenter;
