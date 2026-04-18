"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Dashboard", href: "/", icon: "🏠" },
  { name: "Leads", href: "/leads", icon: "👥" },
  { name: "Templates", href: "/templates", icon: "📧" },
  { name: "Email Scheduler", href: "/email-scheduler", icon: "⏱️" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[260px] bg-white min-h-screen flex flex-col border-r border-gray-200">
      {/* BRAND */}
      <div className="px-6 py-5 text-lg font-bold text-gray-900 border-b border-gray-200">
        CRM System
      </div>

      {/* NAV */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                group flex items-center gap-3 px-4 py-3 rounded-lg
                text-sm font-medium transition-all duration-150
                border-l-4
                ${
                  active
                    ? "border-blue-600 bg-blue-50 text-blue-700 pl-3"
                    : "border-transparent text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                }
              `}
            >
              <span className="text-base">{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* FOOTER */}
      <div className="px-6 py-4 border-t border-gray-200 text-xs text-gray-500">
        © {new Date().getFullYear()} CRM
      </div>
    </aside>
  );
}
