"use client";
import React from "react";
import localforage from "localforage";
import { useRouter, usePathname } from "next/navigation";
import { Power } from 'lucide-react';

const SideBar = () => {
    const router = useRouter();
    const pathname = usePathname();

    const isActive = (path: string) => pathname.includes(path);
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;


    const handleLogout = async () => {
        await fetch(`${BASE_URL}/api/logout`, {
            method: "POST",
            credentials: "include", // send session cookie
        });

        // Clear local storage / localForage
        await localforage.removeItem("user");

        // Redirect to login page
        window.location.href = "/login";
    };


    return (
        <aside className="w-64 bg-secondary/10 p-4 flex flex-col justify-between h-screen">
            <div className="flex flex-col gap-6">
                <div className="flex items-center gap-3 text-2xl font-bold text-primary mb-6">
                    <span className="text-3xl">🛠️</span> FixMate
                </div>
                <div className="flex flex-col space-y-10 mt-6">
                    <button
                        onClick={() => router.push("/home/dashboard")}
                        className={`btn w-full justify-start gap-3 normal-case rounded-lg font-bold shadow-md
                            ${isActive("dashboard") ? "bg-primary/20 text-white" : "btn-ghost hover:bg-primary/20 text-base-content"}`}
                    >
                        <span className="text-xl">🏠</span> Home
                    </button>

                    <button
                        onClick={() => router.push("/home/assets")}
                        className={`btn w-full justify-start gap-3 normal-case rounded-lg font-bold shadow-md
                            ${isActive("asset") ? "bg-primary/20 text-white" : "btn-ghost hover:bg-primary/20 text-base-content"}`}
                    >
                        <span className="text-xl">📦</span> Assets
                    </button>

                    <button
                        onClick={() => router.push("/home/schedules")}
                        className={`btn w-full justify-start gap-3 normal-case rounded-lg font-bold shadow-md
                            ${isActive("schedule") ? "bg-primary/20 text-white" : "btn-ghost hover:bg-primary/20 text-base-content"}`}
                    >
                        <span className="text-xl">📅</span> Schedules
                    </button>

                    <button
                        onClick={() => router.push("/home/tasks")}
                        className={`btn w-full justify-start gap-3 normal-case rounded-lg font-bold shadow-md
                            ${isActive("task") ? "bg-primary/20 text-white" : "btn-ghost hover:bg-primary/20 text-base-content"}`}
                    >
                        <span className="text-xl">📝</span> Tasks
                    </button>

                    <button
                        onClick={() => router.push("/home/settings")}
                        className={`btn w-full justify-start gap-3 normal-case rounded-lg font-bold shadow-md
                            ${isActive("settings") ? "bg-primary/20 text-white" : "btn-ghost hover:bg-primary/20 text-base-content"}`}
                    >
                        <span className="text-xl">⚙️</span> Settings
                    </button>
                </div>
            </div>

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

export default SideBar;
