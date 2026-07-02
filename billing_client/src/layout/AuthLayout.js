import React from "react";
import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="auth-layout">
      <div className="auth-layout__panel">
        <div className="auth-layout__brand">
          <span className="eyebrow">Billing SaaS</span>
          <h1>Run billing, stock, and access control from one calm workspace.</h1>
          <p>
            Designed for role-based operations, polished daily workflows, and
            tenant-aware administration.
          </p>
          <div className="auth-layout__metrics">
            <div className="metric-chip">
              <strong>24</strong>
              <span>Live alerts</span>
            </div>
            <div className="metric-chip">
              <strong>128</strong>
              <span>Invoices today</span>
            </div>
            <div className="metric-chip">
              <strong>99.8%</strong>
              <span>Sync health</span>
            </div>
          </div>
        </div>
        <div className="auth-layout__content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
