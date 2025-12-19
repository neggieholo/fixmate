'use client';

import React from "react";
import { useRouter, usePathname } from "next/navigation";
import { Power } from 'lucide-react';
import localforage from "localforage";

const MobBottomNav = () => {
  const router = useRouter();
  const pathname = usePathname();
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

  const isActive = (path: string) => pathname.includes(path);

  const handleLogout = async () => {
    await fetch(`${BASE_URL}/api/logout`, {
      method: "POST",
      credentials: "include",
    });
    await localforage.removeItem("user");
    window.location.href = "/login";
  };

  const navItems = [
    { path: "/home/dashboard", icon: "🏠", label: "Home" },
    { path: "/home/assets", icon: "📦", label: "Assets" },
    { path: "/home/schedules", icon: "📅", label: "Schedules" },
    { path: "/home/tasks", icon: "📝", label: "Tasks" },
    { path: "/home/settings", icon: "⚙️", label: "Settings" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-around bg-base-100 border-t border-base-300 shadow-lg md:hidden py-1">
      {navItems.map(({ path, icon, label }) => {
        const active = isActive(path);
        return (
          <button
            key={path}
            onClick={() => router.push(path)}
            className={`flex flex-col items-center px-2 py-1 transition-all duration-200
              ${active
                ? "text-primary font-semibold scale-110 bg-base-200 rounded-lg"
                : "text-base-content/60 hover:text-primary"
              }`}
          >
            <span className="text-lg">{icon}</span>
            <span className="text-[10px] mt-0.5">{label}</span>
          </button>
        );
      })}

      <button
        onClick={handleLogout}
        className="flex flex-col items-center px-2 py-1 text-base-content/60 hover:text-error transition-all"
      >
        <Power size={20} strokeWidth={2.5} />
        <span className="text-[10px] mt-0.5">Logout</span>
      </button>
    </nav>
  );
};

export default MobBottomNav;
