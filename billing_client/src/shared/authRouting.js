export const getDefaultRouteForUser = (user) => {
  if (!user) {
    return "/login";
  }

  if (user.role === "employee") {
    return "/attendance";
  }

  return "/dashboard";
};

export const isAdmin = (user) => user?.role === "admin";

export const isEmployee = (user) => user?.role === "employee";
