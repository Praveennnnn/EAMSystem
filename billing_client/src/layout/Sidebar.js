import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { HiOutlineBars3 } from "react-icons/hi2";
import { useSelector } from "react-redux";
import { getNavItemsForRole } from "../shared/navigation";

const Sidebar = () => {
  const user = useSelector((state) => state.auth.user);
  const [collapsed, setCollapsed] = useState(false);
  
  // Get navigation items based on user role
  const navItems = getNavItemsForRole(user?.role);

  return (
    <aside className={`sidebar${collapsed ? " sidebar--collapsed" : ""}`}>
      <div className="sidebar__brand">
        {!collapsed && (
          <>
            <div className="brand-mark">EM</div>
            <div className="sidebar__brand-text">
              <strong>Employee Manager</strong>
              <p>Employee management system</p>
            </div>
          </>
        )}
        <button
          type="button"
          className="sidebar__toggle"
          onClick={() => setCollapsed((c) => !c)}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <HiOutlineBars3 size={18} />
        </button>
      </div>

      <nav className="sidebar__nav">
        <span className="sidebar__label">Menu</span>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className="sidebar__tab"
              title={item.label}
            >
              <span className="sidebar__tab-indicator" />
              <Icon size={20} />
              <span className="sidebar__tab-label">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar__footer">
        <span className="sidebar__label">User</span>
        <div className="sidebar__tenant-card">
          <div>
            <p>{user?.roleLabel || "User"}</p>
            <strong>{user?.name || "User"}</strong>
          </div>
          <span className="status-dot" />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
