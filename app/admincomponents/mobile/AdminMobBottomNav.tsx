'use client';

import React from "react";
import { useRouter, usePathname } from "next/navigation";
import { Layers, Tag, Grid, ClipboardList, Calendar} from 'lucide-react';

const AdminBottomNav = () => {
  const router = useRouter();
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  const navGroups = [
    {
      label: "Assets",
      items: [
        { path: "/admin/assets_category", icon: <Layers size={20} />, label: "Category" },
        { path: "/admin/assets_subcategory", icon: <Tag size={20} />, label: "Subcategory" },
        { path: "/admin/assets_type", icon: <Grid size={20} />, label: "Type" },
      ],
    },
    {
      label: "Tasks",
      items: [
        { path: "/admin/task_category", icon: <ClipboardList size={20} />, label: "Category" },
        { path: "/admin/suggested_tasks", icon: <Calendar size={20} />, label: "Tasks" },
      ],
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-base-100 border-t border-base-300 shadow-lg md:hidden">
      {/* Main nav groups */}
      <div className="flex justify-around py-1">
        {navGroups.map(group => (
          <div key={group.label} className="flex flex-col items-center">
            <span className="text-[10px] font-bold text-gray-500 mb-1">{group.label}</span>
            <div className="flex space-x-2">
              {group.items.map(({ path, icon, label }) => {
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
                    {icon}
                    <span className="text-[10px] mt-0.5">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default AdminBottomNav;
