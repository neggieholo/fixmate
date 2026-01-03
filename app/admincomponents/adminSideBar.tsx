"use client";
import React from "react";
import { useRouter, usePathname } from "next/navigation";
import { Power, Layers, Tag, Grid, ClipboardList, Calendar, Settings } from "lucide-react";

const AdminSideBar = () => {
    const router = useRouter();
    const pathname = usePathname();    
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

    const isActive = (key: string) => {
        const segment = pathname.split("/")[2];
        return segment?.includes(key);
    };


    const handleLogout = async () => {
        await fetch(`${BASE_URL}/api/logout`, {
            method: "POST",
            credentials: "include",
        });
        window.location.href = "/admin";
    };

    return (
        <aside className="w-64 bg-secondary/10 p-4 flex flex-col justify-between h-screen">
            <div className="flex flex-col gap-6">
                <div className="flex items-center gap-3 text-2xl font-bold text-primary mb-6">
                    <span className="text-3xl">🛠️</span> FixMate Admin
                </div>

                <div className="flex flex-col space-y-10 mt-6">
                    {/* Assets Group */}
                    <div className="flex flex-col gap-2">
                        <span className="text-sm font-bold text-gray-500 uppercase">Assets</span>
                        <button
                            onClick={() => router.push("/admin/assets_category")}
                            className={`btn w-full justify-start gap-3 normal-case rounded-lg font-bold shadow-md
                                ${isActive("assets_category") ? "bg-primary/20 text-white" : "btn-ghost hover:bg-primary/20 text-base-content"}`}
                        >
                            <Layers size={20} /> Category
                        </button>
                        <button
                            onClick={() => router.push("/admin/assets_subcategory")}
                            className={`btn w-full justify-start gap-3 normal-case rounded-lg font-bold shadow-md
                                ${isActive("assets_subcategory") ? "bg-primary/20 text-white" : "btn-ghost hover:bg-primary/20 text-base-content"}`}
                        >
                            <Tag size={20} /> Subcategory
                        </button>
                        <button
                            onClick={() => router.push("/admin/assets_type")}
                            className={`btn w-full justify-start gap-3 normal-case rounded-lg font-bold shadow-md
                                ${isActive("assets_type") ? "bg-primary/20 text-white" : "btn-ghost hover:bg-primary/20 text-base-content"}`}
                        >
                            <Grid size={20} /> Type
                        </button>
                    </div>

                    {/* Tasks Group */}
                    <div className="flex flex-col gap-2">
                        <span className="text-sm font-bold text-gray-500 uppercase">Tasks</span>
                        <button
                            onClick={() => router.push("/admin/task_category")}
                            className={`btn w-full justify-start gap-3 normal-case rounded-lg font-bold shadow-md
                                ${isActive("task_category") ? "bg-primary/20 text-white" : "btn-ghost hover:bg-primary/20 text-base-content"}`}
                        >
                            <ClipboardList size={20} /> Category
                        </button>
                        <button
                            onClick={() => router.push("/admin/suggested_tasks")}
                            className={`btn w-full justify-start gap-3 normal-case rounded-lg font-bold shadow-md
                                ${isActive("suggested_tasks") ? "bg-primary/20 text-white" : "btn-ghost hover:bg-primary/20 text-base-content"}`}
                        >
                            <Calendar size={20} /> Tasks
                        </button>
                    </div>

                    {/* Settings Group */}
                    {/* <div className="flex flex-col gap-2">
                        <button
                            onClick={() => router.push("/admin/settings")}
                            className={`btn w-full justify-start gap-3 normal-case rounded-lg font-bold shadow-md
                                ${isActive("settings") ? "bg-primary/20 text-white" : "btn-ghost hover:bg-primary/20 text-base-content"}`}
                        >
                            <Settings size={20} /> Settings
                        </button>
                    </div> */}
                </div>
            </div>

            {/* Logout */}
            <div className="tooltip tooltip-right" data-tip="Logout">
                <button
                    onClick={handleLogout}
                    className="btn w-full justify-center gap-3 normal-case rounded-lg font-bold shadow-md hover:bg-secondary"
                >
                    <Power size={20} strokeWidth={2.5} color="black" />
                </button>
            </div>
        </aside>
    );
};

export default AdminSideBar;
