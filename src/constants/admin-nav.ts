import type { NavigationItem } from "@/types/admin";

export const ADMIN_NAV_ITEMS: NavigationItem[] = [
  { label: "Overview", href: "/admin", icon: "LayoutDashboard" },
  { label: "Users", href: "/admin/users", icon: "Users" },
  { label: "Payments", href: "/admin/payments", icon: "CreditCard" },
  { label: "Analysis", href: "/admin/analysis", icon: "FileSearch" },
  { label: "Markets", href: "/admin/markets", icon: "LineChart" },
  { label: "Market Sources", href: "/admin/market-sources", icon: "Database" },
  { label: "Overrides", href: "/admin/overrides", icon: "SlidersHorizontal" },
  { label: "Waitlist", href: "/admin/waitlist", icon: "ListChecks" },
  { label: "News", href: "/admin/news", icon: "Newspaper" },
  { label: "System", href: "/admin/system", icon: "Server" },
  { label: "Settings", href: "/admin/settings", icon: "Settings" }
];

export const ENVIRONMENT_LABEL = "staging";
