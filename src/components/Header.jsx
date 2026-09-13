
"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthContext } from "../context/AuthContext";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/reports", label: "Reports" },
  { href: "/categories", label: "Categories" },
  { href: "/settings", label: "Settings" },
];

function Header() {
  const { user, logoutUser } = useAuthContext();
  const pathname = usePathname();

  const displayName = user?.username || "Guest";
  const initial = displayName?.charAt(0)?.toUpperCase() || "G";

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const isActive = (href) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-gray-200 bg-white/85 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-600 text-white shadow-sm ring-1 ring-indigo-400/50">₹</div>
            <div className="min-w-0 leading-tight">
              <div className="text-base font-semibold text-gray-900 sm:text-lg">Expense Mate</div>
              <div className="hidden text-[11px] text-gray-500 sm:block">Track smarter, spend better</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive(item.href)
                    ? "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {!user ? (
            <div className="flex items-center gap-2">
              <Link href="/login" className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100">Login</Link>
              <Link href="/signup" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700">Signup</Link>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1.5 ring-1 ring-gray-200">
                <div className="grid h-7 w-7 place-items-center rounded-full bg-indigo-600 text-xs font-bold text-white">{initial}</div>
                <span className="max-w-40 truncate text-sm font-medium text-gray-800">{displayName}</span>
              </div>
              <button type="button" onClick={handleLogout} className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-700">Logout</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;

