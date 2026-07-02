export const demoUsers = [
  {
    id: "u-1",
    name: "Admin User",
    email: "admin@company.com",
    role: "admin",
    roleLabel: "Administrator",
    tenantName: "Company Name",
    defaultWorkspace: "admin",
  },
  {
    id: "u-2",
    name: "John Employee",
    email: "employee@company.com",
    role: "employee",
    roleLabel: "Employee",
    tenantName: "Company Name",
    defaultWorkspace: "employee",
  },
];

export const dashboardStats = [
  { label: "Gross revenue", value: "Rs. 4.8L", change: "+12.4% vs last week", tone: "gold" },
  { label: "Invoices issued", value: "182", change: "26 pending settlement", tone: "slate" },
  { label: "Stock alerts", value: "09", change: "3 critical reorder items", tone: "danger" },
  { label: "Active users", value: "34", change: "2 invites awaiting acceptance", tone: "neutral" },
];

export const notifications = [
  { id: 1, title: "Billing update", message: "Invoice INV-2034 was marked as paid by cashier desk 2.", time: "5m ago", read: false },
  { id: 2, title: "Stock change", message: "Arabica Beans 1kg dropped below the reorder threshold.", time: "18m ago", read: false },
  { id: 3, title: "Account activity", message: "Tenant admin invited a new inventory operator.", time: "42m ago", read: true },
];

export const recentActivity = [
  { id: 1, actor: "Aarav Mehta", action: "approved a tenant role permission update", time: "11:10" },
  { id: 2, actor: "Diya Joseph", action: "voided invoice INV-2031 with audit note", time: "10:54" },
  { id: 3, actor: "Milan Storefront", action: "completed stock adjustment for SKU-192", time: "10:30" },
];

export const billingRows = [
  ["INV-2034", "Priya Foods", "Paid", "Rs. 18,420", "5m ago"],
  ["INV-2033", "Walk-in", "Draft", "Rs. 2,180", "12m ago"],
  ["INV-2032", "Northwind Cafe", "Partial", "Rs. 9,760", "32m ago"],
  ["INV-2031", "Retail Hub", "Voided", "Rs. 4,250", "1h ago"],
];

export const productRows = [
  ["SKU-104", "Arabica Beans 1kg", "Bag", "12", "20", "Low stock"],
  ["SKU-221", "Premium Tea Tin", "Unit", "86", "25", "Healthy"],
  ["SKU-510", "Dark Cocoa Mix", "Box", "31", "15", "Healthy"],
  ["SKU-764", "Vanilla Syrup", "Bottle", "08", "10", "Reorder soon"],
];

export const superAdminUserRows = [
  ["Diya Joseph", "Tenant Admin", "Apex Retail Group", "Active", "8m ago"],
  ["Kiran Ali", "Tenant Admin", "Meridian Stores", "Active", "14m ago"],
  ["Ishita Rao", "Cashier", "Apex Retail Group", "Active", "21m ago"],
  ["Noah Singh", "Inventory User", "Meridian Stores", "Invited", "Pending"],
];

export const tenantUserRows = [
  ["Ishita Rao", "Cashier", "Billing", "Active", "21m ago"],
  ["Madhav Pillai", "Manager", "Operations", "Active", "53m ago"],
  ["Sara Khan", "Inventory User", "Stock", "Active", "1h ago"],
  ["Neha Bose", "Viewer", "Reports", "Invited", "Pending"],
];

export const cashierProductRows = [
  ["SKU-104", "Arabica Beans 1kg", "Bag", "12", "Rs. 680"],
  ["SKU-221", "Premium Tea Tin", "Unit", "86", "Rs. 240"],
  ["SKU-510", "Dark Cocoa Mix", "Box", "31", "Rs. 520"],
  ["SKU-764", "Vanilla Syrup", "Bottle", "08", "Rs. 340"],
];

export const invoiceHistoryRows = [
  ["INV-2034", "Priya Foods", "Paid", "Rs. 18,420", "Today"],
  ["INV-2033", "Walk-in", "Draft", "Rs. 2,180", "Today"],
  ["INV-2032", "Northwind Cafe", "Partial", "Rs. 9,760", "Yesterday"],
  ["INV-2031", "Retail Hub", "Voided", "Rs. 4,250", "Yesterday"],
];

export const cashierDashboardStats = [
  { label: "Bills completed", value: "42", change: "7 in the last hour", tone: "gold" },
  { label: "Cash collected", value: "Rs. 68,900", change: "Shift total", tone: "slate" },
  { label: "Pending drafts", value: "3", change: "Needs completion", tone: "neutral" },
  { label: "Low stock alerts", value: "2", change: "Watch at counter", tone: "danger" },
];

export const cashProducts = [
  { id: 101, prodId: 101, prodName: "Arabica Beans 1kg", unitId: 1, Amt: 680 },
  { id: 102, prodId: 102, prodName: "Premium Tea Tin", unitId: 2, Amt: 240 },
  { id: 103, prodId: 103, prodName: "Dark Cocoa Mix", unitId: 3, Amt: 520 },
  { id: 104, prodId: 104, prodName: "Vanilla Syrup", unitId: 4, Amt: 340 },
];

export const cashUnits = [
  { id: 1, unitName: "Bag", unit_name: "Bag" },
  { id: 2, unitName: "Unit", unit_name: "Unit" },
  { id: 3, unitName: "Box", unit_name: "Box" },
  { id: 4, unitName: "Bottle", unit_name: "Bottle" },
];
