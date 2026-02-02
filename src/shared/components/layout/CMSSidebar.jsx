import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { selectCurrentUser } from "../../../core/store/slices/authSlice.js";
import { useAuth } from "../../hooks/useAuth.js";
export const sidebarMenuData = {
  navigationSections: [

    /* ================= DASHBOARD ================= */
    {
      key: "dashboard",
      title: "Dashboard",
      icon: "home",
      items: [
        {
          key: "overview",
          title: "Overview",
          path: "/dashboard",
          icon: "home",
          roles: ["admin", "sub admin", "cashier", "waiter", "kitchen"],
        },
        {
          key: "analytics",
          title: "Analytics",
          path: "/dashboard/analytics",
          icon: "chart-bar",
          roles: ["admin", "sub admin"],
        },
      ],
    },

    /* ================= ORDER MANAGEMENT ================= */
    {
      key: "orders",
      title: "Orders",
      icon: "shopping-bag",
      items: [
        {
          key: "new-orders",
          title: "New Orders",
          path: "/orders/new",
          icon: "clock",
          roles: ["admin", "sub admin", "cashier", "waiter"],
          badge: {
            type: "new",
            count: 8
          }
        },
        {
          key: "active-orders",
          title: "Active Orders",
          path: "/orders/active",
          icon: "fire",
          roles: ["admin", "sub admin", "cashier", "waiter", "kitchen"],
        },
        {
          key: "order-history",
          title: "Order History",
          path: "/orders/history",
          icon: "archive",
          roles: ["admin", "sub admin", "cashier"],
        },
        {
          key: "take-order",
          title: "Take Order",
          path: "/orders/take",
          icon: "plus-circle",
          roles: ["admin", "sub admin", "waiter"],
        },
        {
          key: "bill-orders",
          title: "Bill Orders",
          path: "/orders/bill",
          icon: "currency-dollar",
          roles: ["admin", "sub admin", "cashier"],
        },
      ],
    },

    /* ================= MASTER ================= */
    {
      key: "master",
      title: "Master",
      icon: "cog",
      items: [
        /* ===== TABLE MANAGEMENT ===== */
        {
          key: "tables",
          title: "Tables",
          path: "/master/tables",
          icon: "table-cells",
          roles: ["admin", "sub admin"],
          items: [
            {
              key: "all-tables",
              title: "All Tables",
              path: "/master/tables/all",
              icon: "table-cells",
              roles: ["admin", "sub admin"],
            },
            {
              key: "add-table",
              title: "Add Table",
              path: "/master/tables/add",
              icon: "plus-circle",
              roles: ["admin"],
            },
            {
              key: "table-groups",
              title: "Table Groups",
              path: "/master/tables/groups",
              icon: "user-group",
              roles: ["admin"],
            },
            {
              key: "floor-plan",
              title: "Floor Plan",
              path: "/master/tables/floor-plan",
              icon: "map",
              roles: ["admin", "sub admin"],
            },
          ],
        },

        /* ===== CATEGORY MANAGEMENT ===== */
        {
          key: "categories",
          title: "Categories",
          path: "/master/categories",
          icon: "folder",
          roles: ["admin", "sub admin"],
          items: [
            {
              key: "all-categories",
              title: "All Categories",
              path: "/master/categories/all",
              icon: "folder",
              roles: ["admin", "sub admin"],
            },
            {
              key: "add-category",
              title: "Add Category",
              path: "/master/categories/add",
              icon: "plus-circle",
              roles: ["admin"],
            },
            {
              key: "category-order",
              title: "Category Order",
              path: "/master/categories/order",
              icon: "arrows-up-down",
              roles: ["admin", "sub admin"],
            },
          ],
        },

        /* ===== ITEM MANAGEMENT ===== */
        {
          key: "items",
          title: "Items",
          path: "/master/items",
          icon: "cube",
          roles: ["admin", "sub admin"],
          items: [
            {
              key: "all-items",
              title: "All Items",
              path: "/master/items/all",
              icon: "cube",
              roles: ["admin", "sub admin"],
            },
            {
              key: "add-item",
              title: "Add Item",
              path: "/master/items/add",
              icon: "plus-circle",
              roles: ["admin", "sub admin"],
            },
            {
              key: "popular-items",
              title: "Popular Items",
              path: "/master/items/popular",
              icon: "fire",
              roles: ["admin", "sub admin"],
            },
            {
              key: "item-variants",
              title: "Item Variants",
              path: "/master/items/variants",
              icon: "arrows-right-left",
              roles: ["admin", "sub admin"],
            },
          ],
        },

        /* ===== TAX MANAGEMENT ===== */
        {
          key: "tax",
          title: "Tax",
          path: "/master/tax",
          icon: "receipt-percent",
          roles: ["admin"],
          items: [
            {
              key: "tax-rates",
              title: "Tax Rates",
              path: "/master/tax/rates",
              icon: "receipt-percent",
              roles: ["admin"],
            },
            {
              key: "add-tax",
              title: "Add Tax",
              path: "/master/tax/add",
              icon: "plus-circle",
              roles: ["admin"],
            },
            {
              key: "tax-groups",
              title: "Tax Groups",
              path: "/master/tax/groups",
              icon: "user-group",
              roles: ["admin"],
            },
          ],
        },

        /* ===== ADDITIONAL MASTER SETTINGS ===== */
        {
          key: "addons",
          title: "Add-ons & Extras",
          path: "/master/addons",
          icon: "plus",
          roles: ["admin"],
        },
        {
          key: "units",
          title: "Units of Measurement",
          path: "/master/units",
          icon: "ruler",
          roles: ["admin"],
        },
        {
          key: "kitchen-stations",
          title: "Kitchen Stations",
          path: "/master/kitchen-stations",
          icon: "beaker",
          roles: ["admin"],
        },
      ],
    },

    /* ================= USER MANAGEMENT ================= */
    {
      key: "users",
      title: "Users",
      icon: "users",
      items: [
        {
          key: "all-users",
          title: "All Users",
          path: "/users",
          icon: "users",
          roles: ["admin"],
        },
        {
          key: "add-user",
          title: "Add User",
          path: "/users/add",
          icon: "user-plus",
          roles: ["admin"],
        },
        {
          key: "user-roles",
          title: "User Roles",
          path: "/users/roles",
          icon: "key",
          roles: ["admin"],
          items: [
            {
              key: "admin-users",
              title: "Admin Users",
              path: "/users/roles/admin",
              icon: "shield-check",
              roles: ["admin"],
            },
            {
              key: "sub-admin-users",
              title: "Sub Admin Users",
              path: "/users/roles/sub-admin",
              icon: "shield-exclamation",
              roles: ["admin"],
            },
            {
              key: "waiter-users",
              title: "Waiters",
              path: "/users/roles/waiter",
              icon: "user",
              roles: ["admin"],
            },
            {
              key: "kitchen-users",
              title: "Kitchen Staff",
              path: "/users/roles/kitchen",
              icon: "beaker",
              roles: ["admin"],
            },
            {
              key: "cashier-users",
              title: "Cashiers",
              path: "/users/roles/cashier",
              icon: "currency-dollar",
              roles: ["admin"],
            },
          ],
        },
        {
          key: "user-permissions",
          title: "Permissions",
          path: "/users/permissions",
          icon: "lock-closed",
          roles: ["admin"],
        },
        {
          key: "attendance",
          title: "Attendance",
          path: "/users/attendance",
          icon: "calendar",
          roles: ["admin", "sub admin"],
        },
        {
          key: "user-reports",
          title: "User Reports",
          path: "/users/reports",
          icon: "document-chart",
          roles: ["admin"],
        },
      ],
    },

    /* ================= SETTINGS ================= */
    {
      key: "settings",
      title: "Settings",
      icon: "cog",
      items: [
        {
          key: "restaurant-settings",
          title: "Restaurant Settings",
          path: "/settings/restaurant",
          icon: "building",
          roles: ["admin"],
          items: [
            {
              key: "basic-info",
              title: "Basic Information",
              path: "/settings/restaurant/basic",
              icon: "information-circle",
              roles: ["admin"],
            },
            {
              key: "contact-info",
              title: "Contact Information",
              path: "/settings/restaurant/contact",
              icon: "phone",
              roles: ["admin"],
            },
            {
              key: "timings",
              title: "Business Hours",
              path: "/settings/restaurant/timings",
              icon: "clock",
              roles: ["admin"],
            },
            {
              key: "logo",
              title: "Logo & Branding",
              path: "/settings/restaurant/logo",
              icon: "photo",
              roles: ["admin"],
            },
          ],
        },
        {
          key: "order-settings",
          title: "Order Settings",
          path: "/settings/order",
          icon: "shopping-bag",
          roles: ["admin"],
        },
        {
          key: "billing-settings",
          title: "Billing Settings",
          path: "/settings/billing",
          icon: "currency-dollar",
          roles: ["admin"],
          items: [
            {
              key: "payment-methods",
              title: "Payment Methods",
              path: "/settings/billing/payments",
              icon: "credit-card",
              roles: ["admin"],
            },
            {
              key: "discount-settings",
              title: "Discount Settings",
              path: "/settings/billing/discount",
              icon: "tag",
              roles: ["admin"],
            },
            {
              key: "invoice-settings",
              title: "Invoice Settings",
              path: "/settings/billing/invoice",
              icon: "document-text",
              roles: ["admin"],
            },
          ],
        },
        {
          key: "printer-settings",
          title: "Printer Settings",
          path: "/settings/printers",
          icon: "printer",
          roles: ["admin"],
        },
        {
          key: "notification-settings",
          title: "Notifications",
          path: "/settings/notifications",
          icon: "bell",
          roles: ["admin"],
        },
        {
          key: "backup-settings",
          title: "Backup & Restore",
          path: "/settings/backup",
          icon: "cloud",
          roles: ["admin"],
        },
        {
          key: "system-settings",
          title: "System Settings",
          path: "/settings/system",
          icon: "cog",
          roles: ["admin"],
        },
      ],
    },

    /* ================= REPORTS ================= */
    {
      key: "reports",
      title: "Reports",
      icon: "chart-bar",
      items: [
        {
          key: "sales-reports",
          title: "Sales Reports",
          path: "/reports/sales",
          icon: "currency-dollar",
          roles: ["admin", "sub admin"],
          items: [
            {
              key: "daily-sales",
              title: "Daily Sales",
              path: "/reports/sales/daily",
              icon: "calendar",
              roles: ["admin", "sub admin"],
            },
            {
              key: "weekly-sales",
              title: "Weekly Sales",
              path: "/reports/sales/weekly",
              icon: "calendar",
              roles: ["admin", "sub admin"],
            },
            {
              key: "monthly-sales",
              title: "Monthly Sales",
              path: "/reports/sales/monthly",
              icon: "calendar",
              roles: ["admin", "sub admin"],
            },
            {
              key: "yearly-sales",
              title: "Yearly Sales",
              path: "/reports/sales/yearly",
              icon: "calendar",
              roles: ["admin", "sub admin"],
            },
          ],
        },
        {
          key: "order-reports",
          title: "Order Reports",
          path: "/reports/orders",
          icon: "shopping-bag",
          roles: ["admin", "sub admin"],
          items: [
            {
              key: "order-summary",
              title: "Order Summary",
              path: "/reports/orders/summary",
              icon: "document-text",
              roles: ["admin", "sub admin"],
            },
            {
              key: "order-details",
              title: "Order Details",
              path: "/reports/orders/details",
              icon: "document-magnifying-glass",
              roles: ["admin", "sub admin"],
            },
            {
              key: "cancelled-orders",
              title: "Cancelled Orders",
              path: "/reports/orders/cancelled",
              icon: "x-circle",
              roles: ["admin", "sub admin"],
            },
          ],
        },
        {
          key: "item-reports",
          title: "Item Reports",
          path: "/reports/items",
          icon: "cube",
          roles: ["admin", "sub admin"],
          items: [
            {
              key: "popular-items",
              title: "Popular Items",
              path: "/reports/items/popular",
              icon: "fire",
              roles: ["admin", "sub admin"],
            },
            {
              key: "low-stock",
              title: "Low Stock Items",
              path: "/reports/items/low-stock",
              icon: "exclamation",
              roles: ["admin", "sub admin"],
            },
            {
              key: "item-sales",
              title: "Item Sales Analysis",
              path: "/reports/items/sales",
              icon: "chart-bar",
              roles: ["admin", "sub admin"],
            },
          ],
        },
        {
          key: "user-reports",
          title: "User Reports",
          path: "/reports/users",
          icon: "users",
          roles: ["admin"],
          items: [
            {
              key: "staff-performance",
              title: "Staff Performance",
              path: "/reports/users/performance",
              icon: "chart-bar",
              roles: ["admin"],
            },
            {
              key: "attendance-reports",
              title: "Attendance Reports",
              path: "/reports/users/attendance",
              icon: "calendar",
              roles: ["admin"],
            },
            {
              key: "waiter-reports",
              title: "Waiter Reports",
              path: "/reports/users/waiters",
              icon: "user",
              roles: ["admin"],
            },
          ],
        },
        {
          key: "financial-reports",
          title: "Financial Reports",
          path: "/reports/financial",
          icon: "banknotes",
          roles: ["admin"],
          items: [
            {
              key: "tax-reports",
              title: "Tax Reports",
              path: "/reports/financial/tax",
              icon: "receipt-percent",
              roles: ["admin"],
            },
            {
              key: "profit-loss",
              title: "Profit & Loss",
              path: "/reports/financial/profit-loss",
              icon: "chart-line",
              roles: ["admin"],
            },
            {
              key: "expense-reports",
              title: "Expense Reports",
              path: "/reports/financial/expenses",
              icon: "receipt",
              roles: ["admin"],
            },
          ],
        },
        {
          key: "export-reports",
          title: "Export Reports",
          path: "/reports/export",
          icon: "arrow-down-tray",
          roles: ["admin"],
        },
      ],
    },

    /* ================= QUICK ACTIONS ================= */
    {
      key: "quick-actions",
      title: "Quick Actions",
      icon: "bolt",
      items: [
        {
          key: "take-quick-order",
          title: "Take Quick Order",
          path: "/quick/order",
          icon: "plus-circle",
          roles: ["admin", "sub admin", "waiter"],
        },
        {
          key: "print-bill",
          title: "Print Bill",
          path: "/quick/print-bill",
          icon: "printer",
          roles: ["admin", "sub admin", "cashier"],
        },
        {
          key: "add-customer",
          title: "Add Customer",
          path: "/quick/add-customer",
          icon: "user-plus",
          roles: ["admin", "sub admin", "waiter"],
        },
        {
          key: "inventory-check",
          title: "Inventory Check",
          path: "/quick/inventory",
          icon: "archive-box",
          roles: ["admin", "sub admin"],
        },
      ],
    },

  ],
};    


export const Sidebar = ({
  isCollapsed: externalCollapsed,
  onToggle,
  isMobile = false,
}) => {
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    main: true,
    management: false,
    "project-main": false,
    "general-report": false,
    "weekly-report": false,
    letter: false,
    insurance: false,
    "tour-approval": false,
    complaint: false,
    bill: false,
    message: false,
    reports: false,
    suggestions: false,
    attendance: false,
    tenders: false,
    "inventory-management": false,
    applications: false,
    "employees-salary": false,
  });

  const location = useLocation();
  const user = useSelector(selectCurrentUser);
  const { logout } = useAuth();

  const isCollapsed =
    externalCollapsed !== undefined ? externalCollapsed : internalCollapsed;

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const toggleSection = (sectionKey) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionKey]: !prev[sectionKey],
    }));
  };

  const icons = {
    home: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
        />
      </svg>
    ),
    definemain: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
    users: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
        />
      </svg>
    ),
    briefcase: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.054c-.39.049-.777.102-1.163.158-1.676.24-3.18 1.9-3.18 3.64v1.68m-16.5-10.09c.408.047.821.095 1.238.145 1.676.24 3.18 1.9 3.18 3.64v1.68m3.75-2.62h.375a2.25 2.25 0 012.25 2.25v0a2.25 2.25 0 01-2.25 2.25h-.375m0 0h-.375a1.125 1.125 0 01-1.125-1.125v-1.5a1.125 1.125 0 011.125-1.125h.375m0 0V9.375a1.125 1.125 0 011.125-1.125h4.5A1.125 1.125 0 0116.5 9.375v.375"
        />
      </svg>
    ),
    chartbar: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
        />
      </svg>
    ),
    calendar: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
        />
      </svg>
    ),
    document: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
        />
      </svg>
    ),
    shieldcheck: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
        />
      </svg>
    ),
    plane: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
        />
      </svg>
    ),
    exclamation: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
        />
      </svg>
    ),
    receipt: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h4.125M8.25 8.25V6.108"
        />
      </svg>
    ),
    chatbubble: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"
        />
      </svg>
    ),
    documentchart: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
    lightbulb: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"
        />
      </svg>
    ),
    clock: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    documentduplicate: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75"
        />
      </svg>
    ),
    cube: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"
        />
      </svg>
    ),
    pencil: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
        />
      </svg>
    ),
    banknotes: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H15.75c.621 0 1.125.504 1.125 1.125v.375m0 0c.001 6.225-4.2 11.132-10.75 11.132S.375 11.1.375 4.875"
        />
      </svg>
    ),
    chevronDown: (
      <svg
        className="w-4 h-4 transition-transform duration-200"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m19.5 8.25-7.5 7.5-7.5-7.5"
        />
      </svg>
    ),
    chevronRight: (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m8.25 4.5 7.5 7.5-7.5 7.5"
        />
      </svg>
    ),
    logout: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75"
        />
      </svg>
    ),
    menu: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
        />
      </svg>
    ),
    close: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6 18L18 6M6 6l12 12"
        />
      </svg>
    ),
  };

  const getIcon = (iconKey) => icons[iconKey] || null;
  const hasPermission = () => true;
  const isActive = (path) => location.pathname === path;

  const handleToggle = () => {
    if (onToggle) {
      onToggle();
    } else {
      setInternalCollapsed(!internalCollapsed);
    }
  };

  return (
    <div
      className={`
      ${isCollapsed ? "w-16" : "w-72"}
      ${isMobile ? "fixed inset-y-0 left-0 z-50 w-72" : "relative"}
      bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ease-in-out
      ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-full"}
      shadow-sm
    `}
    >
      {/* Header */}
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 bg-[oklch(62.7%_0.265_303.9)] rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-sm">CMS</span>
              </div>
              <div>
                <h1 className="text-lg font-semibold text-gray-900">
                  Compliance  System
                </h1>
                <p className="text-xs text-gray-500 font-medium">
                  Governance • Risk • Audit • Policy
                </p>
              </div>
            </div>
          )}
          {!isMobile && (
            <button
              onClick={handleToggle}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 text-gray-400 hover:text-gray-600"
              title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {isCollapsed ? icons.menu : icons.close}
            </button>
          )}
        </div>
      </div>


      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="px-3 space-y-1">
          {sidebarMenuData.navigationSections.map((section) => {
            const onlyItem =
              section.items.length === 1 ? section.items[0] : null;

            if (onlyItem && onlyItem.path === "/dashboard") {
              const active = isActive(onlyItem.path);
              return (
                <Link
                  key={section.key}
                  to={onlyItem.path}
                  className={`
                    group flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
                    ${active
                      ? "bg-blue-50 text-blue-700 border-l-4 border-blue-600 shadow-sm"
                      : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                    }
                    ${isCollapsed ? "justify-center px-2" : ""}
                  `}
                  title={isCollapsed ? onlyItem.title : ""}
                >
                  <div className="flex items-center space-x-3">
                    <span
                      className={`
                      ${active
                          ? "text-blue-600"
                          : "text-gray-400 group-hover:text-gray-600"
                        }
                      transition-colors duration-200
                    `}
                    >
                      {getIcon(onlyItem.icon)}
                    </span>
                    {!isCollapsed && <span>{onlyItem.title}</span>}
                  </div>
                </Link>
              );
            }

            return (
              <div key={section.key} className="space-y-1">
                <button
                  onClick={() => toggleSection(section.key)}
                  className={`
                    w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium
                    text-gray-700 hover:text-gray-900 hover:bg-gray-50 transition-colors duration-200
                    ${isCollapsed ? "justify-center px-2" : ""}
                  `}
                  title={isCollapsed ? section.title : ""}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-gray-400 group-hover:text-gray-600">
                      {getIcon(section.icon)}
                    </span>
                    {!isCollapsed && <span>{section.title}</span>}
                  </div>
                  {!isCollapsed && (
                    <span
                      className={`
                      transition-transform duration-200 text-gray-400
                      ${expandedSections[section.key] ? "rotate-180" : ""}
                    `}
                    >
                      {icons.chevronDown}
                    </span>
                  )}
                </button>

                {(expandedSections[section.key] || isCollapsed) &&
                  !isCollapsed && (
                    <div className="ml-6 space-y-1">
                      {section.items.map((item) => {
                        if (!hasPermission(item)) return null;
                        const active = isActive(item.path);

                        return (
                          <Link
                            key={item.key}
                            to={item.path}
                            className={`
                            group flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200
                            ${active
                                ? "bg-blue-50 text-blue-700 border-l-2 border-blue-600"
                                : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                              }
                          `}
                          >
                            <div className="flex items-center space-x-3">
                              <span
                                className={`
                              ${active
                                    ? "text-blue-600"
                                    : "text-gray-400 group-hover:text-gray-600"
                                  }
                              transition-colors duration-200
                            `}
                              >
                                {getIcon(item.icon)}
                              </span>
                              <span className="truncate">{item.title}</span>
                            </div>
                            {item.badge && (
                              <span className="px-2 py-0.5 text-xs font-semibold bg-blue-100 text-blue-800 rounded-full">
                                {item.badge}
                              </span>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  )}
              </div>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
