
import React from "react";
import Link from "next/link";
export default function Footer() {
  return (
    <footer className="relative border-t border-indigo-100/60 bg-gray-900 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row">

        {/* Copyright */}
        <div className="text-sm text-gray-100">
          © {new Date().getFullYear()} Smart Expense Manager
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-wrap items-center justify-center gap-5 text-sm">

          <Link
            href="/about"
            className="text-gray-100 hover:underline"
          >
            About
          </Link>

          <Link
            href="/pricing"
            className="text-gray-100 hover:underline"
          >
            Pricing
          </Link>

          <Link
            href="/contact"
            className="text-gray-100 hover:underline"
          >
            Contact
          </Link>

          <Link
            href="/privacy"
            className="text-gray-100 hover:underline"
          >
            Privacy Policy
          </Link>

        </nav>

      
      </div>
    </footer>
  );
}


