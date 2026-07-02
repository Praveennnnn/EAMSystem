import React from "react";
import SurfaceCard from "./SurfaceCard";

const ActivityFeed = ({ items }) => {
  return (
    <SurfaceCard title="Activity feed" subtitle="Audit-friendly operational timeline">
      <div className="activity-feed">
        {items.map((item) => (
          <div key={item.id} className="activity-feed__item">
            <div className="activity-feed__dot" />
            <div>
              <strong>{item.actor}</strong>
              <p>{item.action}</p>
            </div>
            <span>{item.time}</span>
          </div>
        ))}
      </div>
    </SurfaceCard>
  );
};

export default ActivityFeed;
