import {
  HiOutlineHome,
  HiOutlineUserPlus,
  HiOutlineCalendarDays,
} from "react-icons/hi2";

// Admin navigation items - Full access
export const adminNavItems = [
  { to: "/dashboard", label: "Dashboard", icon: HiOutlineHome },
  { to: "/add-user", label: "Add User", icon: HiOutlineUserPlus },
  { to: "/attendance", label: "Attendance", icon: HiOutlineCalendarDays },
];

// Employee navigation items - Attendance only
export const employeeNavItems = [
  { to: "/attendance", label: "Attendance", icon: HiOutlineCalendarDays },
];

// Helper function to get navigation items based on role
export const getNavItemsForRole = (role) => {
  if (role === "admin") {
    return adminNavItems;
  }
  return employeeNavItems;
};
