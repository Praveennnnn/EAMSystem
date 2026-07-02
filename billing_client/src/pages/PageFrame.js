import React from "react";

const PageFrame = ({ eyebrow, title, description, actions, children }) => {
  return (
    <section className="page-frame">
      <div className="page-frame__header">
        <div>
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
        {actions ? <div className="page-frame__actions">{actions}</div> : null}
      </div>
      {children}
    </section>
  );
};

export default PageFrame;
