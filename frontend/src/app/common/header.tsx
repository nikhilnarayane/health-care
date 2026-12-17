
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface HeaderProps {
  userName?: string;
  userEmail?: string;
}

export default function Header({
  userName,
  userEmail,
}: HeaderProps) {
  const router = useRouter();

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  };

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    router.replace("/login");
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-blue-100 bg-white shadow-sm">

      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <a href="/dashboard" className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-7 w-7"
            >
              <path d="M12 2v20M2 12h20" />
              <path d="M19 5a4 4 0 0 0-7-2.5A4 4 0 0 0 5 5c0 7 7 10 7 10s7-3 7-10Z" />
            </svg>
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-tight text-blue-900 sm:text-xl">
              Global <span className="text-blue-600">Health Care</span>
            </h1>

            <p className="hidden text-[10px] font-medium tracking-[2px] text-slate-500 sm:block">
              YOUR HEALTH, OUR PRIORITY
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 md:flex">

          <a
            href="/dashboard"
            className="text-sm font-semibold text-blue-600"
          >
            Dashboard
          </a>

          <a
            href="/dashboard#profile"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            My Profile
          </a>

          <a
            href="/dashboard#services"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Services
          </a>

          <a
            href="/dashboard#about"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            About Us
          </a>

        </nav>

        {/* Desktop User Profile */}
        <div className="relative hidden md:block">

          <button
            type="button"
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1.5 pl-2 pr-3 transition hover:border-blue-300 hover:bg-blue-50"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
              {userName ? getInitials(userName) : "U"}
            </div>

            <span className="max-w-28 truncate text-sm font-semibold text-slate-700">
              {userName || "My Account"}
            </span>

            <svg
              className="h-4 w-4 text-slate-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-14 w-56 rounded-xl border border-slate-100 bg-white p-2 shadow-xl">

              <div className="border-b border-slate-100 px-3 py-2">
                <p className="text-sm font-semibold text-slate-800">
                  {userName || "User"}
                </p>

                <p className="truncate text-xs text-slate-500">
                  {userEmail || ""}
                </p>
              </div>

              <a
                href="/dashboard#profile"
                onClick={() => setProfileOpen(false)}
                className="mt-1 block rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600"
              >
                My Profile
              </a>

              <button
                onClick={handleLogout}
                className="w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50"
              >
                Sign Out
              </button>

            </div>
          )}

        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-blue-50 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M6 18 18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

      </div>

      {/* Mobile / Tablet Navigation */}
      {menuOpen && (
        <div className="border-t border-blue-100 bg-white px-4 py-4 shadow-lg md:hidden">

          <nav className="flex flex-col gap-1">

            <a
              href="/dashboard"
              onClick={closeMenu}
              className="rounded-lg bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-600"
            >
              Dashboard
            </a>

            <a
              href="/dashboard#profile"
              onClick={closeMenu}
              className="rounded-lg px-4 py-3 text-sm font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-600"
            >
              My Profile
            </a>

            <a
              href="/dashboard#services"
              onClick={closeMenu}
              className="rounded-lg px-4 py-3 text-sm font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-600"
            >
              Services
            </a>

            <a
              href="/dashboard#about"
              onClick={closeMenu}
              className="rounded-lg px-4 py-3 text-sm font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-600"
            >
              About Us
            </a>

            <div className="my-2 border-t border-slate-100" />

            {userName && (
              <div className="flex items-center gap-3 px-4 py-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                  {getInitials(userName)}
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-800">
                    {userName}
                  </p>
                  <p className="truncate text-xs text-slate-500">
                    {userEmail}
                  </p>
                </div>
              </div>
            )}

            <button
              onClick={handleLogout}
              className="mt-1 rounded-lg px-4 py-3 text-left text-sm font-semibold text-red-600 hover:bg-red-50"
            >
              Sign Out
            </button>

          </nav>
        </div>
      )}

    </header>
  );
}
