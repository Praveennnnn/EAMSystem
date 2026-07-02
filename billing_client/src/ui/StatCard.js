import React from "react";

const StatCard = ({ label, value, change, tone }) => {
  return (
    <article className={`stat-card stat-card--${tone || "neutral"}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      <p>{change}</p>
    </article>
  );
};

export default StatCard;
