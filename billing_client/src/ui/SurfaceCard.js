import React from "react";

const SurfaceCard = ({ title, subtitle, children }) => {
  return (
    <section className="surface-card">
      <div className="surface-card__header">
        <h3>{title}</h3>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {children}
    </section>
  );
};

export default SurfaceCard;
