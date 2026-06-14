export const PLANS = [
  {
    name: "Free",
    price: 0,
    storage: "2 GB",
    features: ["2 GB Storage", "5 Users", "Basic Document Vault", "Email Support"],
    color: "gray",
  },
  {
    name: "Starter",
    price: 199,
    storage: "10 GB",
    features: ["10 GB Storage", "10 Users", "AI Search", "Compliance Tracker", "Priority Support"],
    color: "blue",
  },
  {
    name: "Professional",
    price: 999,
    storage: "100 GB",
    features: ["100 GB Storage", "50 Users", "AI Assistant", "Advanced Analytics", "API Access", "Custom Folders"],
    color: "indigo",
  },
  {
    name: "Business",
    price: 2999,
    storage: "1 TB",
    features: ["1 TB Storage", "Unlimited Users", "Full AI Suite", "White-label", "SSO", "Dedicated Support"],
    color: "purple",
  },
  {
    name: "Enterprise",
    price: null,
    storage: "Custom",
    features: ["Custom Storage", "Unlimited Everything", "On-premise Option", "SLA", "Compliance Reports", "Custom Integrations"],
    color: "gold",
  },
];

export const FOLDER_TYPES = [
  { id: "gst", label: "GST Documents", icon: "FileText", color: "blue" },
  { id: "roc", label: "ROC / MCA", icon: "Building2", color: "purple" },
  { id: "income-tax", label: "Income Tax", icon: "Receipt", color: "green" },
  { id: "bank", label: "Bank Documents", icon: "Landmark", color: "yellow" },
  { id: "legal", label: "Legal", icon: "Scale", color: "red" },
  { id: "agreements", label: "Agreements", icon: "FileSignature", color: "orange" },
  { id: "vendors", label: "Vendors", icon: "Store", color: "teal" },
  { id: "employees", label: "Employees", icon: "Users", color: "cyan" },
  { id: "insurance", label: "Insurance", icon: "Shield", color: "emerald" },
  { id: "licenses", label: "Licenses & Permits", icon: "BadgeCheck", color: "lime" },
  { id: "amazon", label: "Amazon Seller", icon: "ShoppingCart", color: "amber" },
  { id: "flipkart", label: "Flipkart Seller", icon: "Package", color: "blue" },
  { id: "import-export", label: "Import / Export", icon: "Globe2", color: "violet" },
  { id: "personal", label: "Personal Documents", icon: "User", color: "pink" },
];

export const COMPLIANCE_ITEMS = [
  { id: "gst-r1", name: "GSTR-1", category: "GST", dueDate: "2025-07-11", status: "upcoming" },
  { id: "gst-r3b", name: "GSTR-3B", category: "GST", dueDate: "2025-07-20", status: "upcoming" },
  { id: "tds-q1", name: "TDS Q1 Return", category: "TDS", dueDate: "2025-07-31", status: "upcoming" },
  { id: "pf-june", name: "PF Return - June", category: "PF", dueDate: "2025-07-15", status: "pending" },
  { id: "esic-june", name: "ESIC Return - June", category: "ESIC", dueDate: "2025-07-21", status: "pending" },
  { id: "advance-tax", name: "Advance Tax Q1", category: "Income Tax", dueDate: "2025-06-15", status: "overdue" },
  { id: "roc-aoc4", name: "ROC AOC-4", category: "ROC", dueDate: "2025-10-29", status: "upcoming" },
  { id: "roc-mgmt7", name: "ROC MGT-7", category: "ROC", dueDate: "2025-11-29", status: "upcoming" },
];

export const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/vault", label: "Document Vault", icon: "FolderOpen" },
  { href: "/compliance", label: "Compliance", icon: "CheckCircle" },
  { href: "/agreements", label: "Agreements", icon: "FileSignature" },
  { href: "/ai-assistant", label: "AI Assistant", icon: "Bot" },
  { href: "/team", label: "Team", icon: "Users" },
  { href: "/analytics", label: "Analytics", icon: "BarChart3" },
  { href: "/audit", label: "Audit Trail", icon: "Activity" },
  { href: "/settings", label: "Settings", icon: "Settings" },
];
