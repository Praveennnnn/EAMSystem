import React from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { getNavItemsForRole } from "../shared/navigation";

const MobileNav = () => {
  const user = useSelector((state) => state.auth.user);
  const navItems = getNavItemsForRole(user?.role);

  return (
    <nav className="mobile-nav">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink key={item.to} to={item.to} className="mobile-nav__link">
            <Icon size={18} />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};

export default MobileNav;
