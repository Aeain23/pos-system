import { useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Receipt,
  Users,
  Boxes,
  BarChart3,
  Settings,
} from "lucide-react";

const menuItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "POS",
    path: "/pos",
    icon: ShoppingCart,
  },
  {
    label: "Products",
    path: "/products",
    icon: Package,
  },
  {
    label: "Orders",
    path: "/orders",
    icon: Receipt,
  },
  {
    label: "Customers",
    path: "/customers",
    icon: Users,
  },
  {
    label: "Inventory",
    path: "/inventory",
    icon: Boxes,
  },
  {
    label: "Reports",
    path: "/reports",
    icon: BarChart3,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <aside className={`hidden w-64 shrink-0 border-r lg:flex lg:flex-col transition-colors ${
      isDark
        ? "bg-zinc-800 border-zinc-700"
        : "bg-white border-slate-200"
    }`}>

      <div className={`flex h-20 items-center border-b px-6 transition-colors ${
        isDark
          ? "border-zinc-700"
          : "border-slate-100"
      }`}>

        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl text-white">
            🛒
          </div>

          <div>
            <h1 className={`font-bold ${isDark ? "text-zinc-100" : "text-slate-900"}`}>
              POS 
            </h1>

            <p className={`text-xs ${isDark ? "text-zinc-400" : "text-slate-400"}`}>
              Management System
            </p>
          </div>

        </div>

      </div>

      <nav className="flex-1 space-y-1 p-4">

        {menuItems.map((item) => {

          const Icon = item.icon;

          const active =
            location.pathname ===
            item.path;

          return (
            <button
              key={item.path}
              onClick={() =>
                navigate(item.path)
              }
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                active
                  ? "bg-blue-600 text-white shadow-sm"
                  : isDark
                  ? "text-zinc-300 hover:bg-zinc-700"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >

              <Icon size={19} />

              <span>
                {item.label}
              </span>

            </button>
          );

        })}

      </nav>

      <div className={`border-t p-4 transition-colors ${
        isDark
          ? "border-zinc-700"
          : "border-slate-100"
      }`}>

        <div className={`rounded-xl p-3 ${
          isDark
            ? "bg-zinc-700"
            : "bg-slate-50"
        }`}>

          <p className={`text-xs ${isDark ? "text-zinc-400" : "text-slate-400"}`}>
            Logged in as
          </p>

          <p className={`mt-1 text-sm font-semibold ${isDark ? "text-zinc-100" : "text-slate-900"}`}>
            Admin
          </p>

        </div>

      </div>

    </aside>
  );
}