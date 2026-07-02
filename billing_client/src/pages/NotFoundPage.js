import React from "react";
import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className="not-found">
      <span className="eyebrow">404</span>
      <h1>That workspace page does not exist.</h1>
      <p>The route may have moved during the frontend reorganization.</p>
      <Link to="/add-users" className="button button--primary">
        Return to add users
      </Link>
    </div>
  );
};

export default NotFoundPage;
