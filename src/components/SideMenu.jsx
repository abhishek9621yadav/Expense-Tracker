"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FaHome, FaPlusCircle, FaListUl, FaUserCog, FaChartBar, FaTags, FaBars, FaTimes } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { BiLogOut } from "react-icons/bi";
import { useAuthContext } from "@/context/AuthContext";

const menuItems = [
  { name: "Dashboard", icon: <FaHome />, path: "/dashboard" },
  { name: "Add Expense", icon: <FaPlusCircle />, path: "/dashboard/add-expense" },
  { name: "View Expenses", icon: <FaListUl />, path: "/dashboard/view-expense" },
  { name: "Reports", icon: <FaChartBar />, path: "/reports" },
  { name: "Categories", icon: <FaTags />, path: "/categories" },
  { name: "Recycle Bin", icon: <MdDelete />, path: "/dashboard/recycle-bin" },
  { name: "Settings", icon: <FaUserCog />, path: "/settings" },
];

function SideMenu() {
  const { user, logoutUser } = useAuthContext();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const displayName = user?.username || "User";
  const initial = displayName?.charAt(0)?.toUpperCase() || "U";

  const handleLogout = async () => {
    try {
      await logoutUser();
      setMobileOpen(false);
      router.push("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const isActive = (path) => pathname === path || pathname.startsWith(`${path}/`);

  const menuContent = (
    <div className="flex h-full flex-col bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white shadow-xl">
      <div className="border-b border-white/10 px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 ring-1 ring-white/15">₹</div>
            <div className="min-w-0">
              <div className="text-sm font-semibold leading-tight">Smart Expense</div>
              <div className="text-[11px] leading-tight text-gray-400">Track and manage spending</div>
            </div>
          </div>
          <button type="button" className="rounded-lg p-2 text-gray-300 hover:bg-white/5 hover:text-white md:hidden" onClick={() => setMobileOpen(false)} aria-label="Close menu">
            <FaTimes />
          </button>
        </div>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/5 px-2.5 py-1.5 ring-1 ring-white/10">
          <div className="grid h-6 w-6 place-items-center rounded-full bg-white/10 text-[11px] font-bold">{initial}</div>
          <span className="max-w-28 truncate text-xs text-gray-200">{displayName}</span>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3">
        {menuItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              href={item.path}
              onClick={() => setMobileOpen(false)}
              className={`group relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 transition-all ${
                active ? "bg-white/10 text-white ring-1 ring-white/15" : "text-gray-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className={`grid h-9 w-9 place-items-center rounded-md ${active ? "bg-white/15" : "bg-white/5"} text-lg`}>
                {item.icon}
              </span>
              <span className="truncate text-sm font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 px-3 py-3">
        <button type="button" onClick={handleLogout} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-gray-300 transition hover:bg-white/5 hover:text-white">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-white/5"><BiLogOut className="text-lg" /></span>
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div className="md:hidden">
        <button type="button" onClick={() => setMobileOpen(true)} className="fixed left-4 top-20 z-40 rounded-xl bg-slate-900 p-3 text-white shadow-lg" aria-label="Open sidebar menu">
          <FaBars />
        </button>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/60" onClick={() => setMobileOpen(false)}>
            <div className="h-full w-72 max-w-[85vw]" onClick={(event) => event.stopPropagation()}>
              {menuContent}
            </div>
          </div>
        )}
      </div>

      <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-slate-950 md:block">
        {menuContent}
      </aside>
    </>
  );
}

export default SideMenu;
