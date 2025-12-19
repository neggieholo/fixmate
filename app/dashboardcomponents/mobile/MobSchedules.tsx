import React from "react";
import { Schedule } from "@/app/utlis/interfaces";
import calculateTaskDates from "@/app/utlis/ScheduleHelper";
import Link from "next/link";

interface Props {
    schedules: Schedule[];
}

const MobileSchedules = ({ schedules }: Props) => {
    const total = schedules.length;
    const active = schedules.filter((s) => s.status === "active").length;
    const paused = schedules.filter((s) => s.status === "paused").length;
    const upcoming = schedules.filter(
        (s) => new Date(s.start_date!) > new Date()
    ).length;
    const now = new Date();
    const ongoing = schedules.filter(
        (s) =>
            s.start_date &&
            new Date(s.start_date) <= now &&
            (!s.end_date || new Date(s.end_date) >= now)
    ).length;
    const recentSchedules = [...schedules]
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        .slice(0, 3);

    return (
        <div className="pt-20 px-4 pb-24 space-y-6 bg-base-200 min-h-screen">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-bold text-primary">Maintenance Schedules</h1>
                <Link href="/home/addschedule" className="btn btn-primary btn-sm">
                    + New Schedule
                </Link>
            </div>

            {/* Summary Cards (stacked for mobile) */}
            <div className="grid grid-cols-2 gap-3">
                {[
                    { title: "Total Schedules", value: total, color: "text-primary" },
                    { title: "Active", value: active, color: "text-success" },
                    { title: "Paused", value: paused, color: "text-warning" },
                    { title: "Pending", value: upcoming, color: "text-info" },
                    { title: "Ongoing", value: ongoing, color: "text-secondary" },
                ].map((item, i) => (
                    <div key={i} className="card bg-base-100 shadow-md">
                        <div className="card-body text-center p-3">
                            <h2 className="text-sm font-semibold">{item.title}</h2>
                            <p className={`text-xl font-bold ${item.color}`}>{item.value ?? "—"}</p>
                        </div>
                    </div>
                ))}
            </div>

            <h2 className="text-xl font-bold text-primary">
                Recent Schedules
            </h2>
            {schedules.length > 0 ? (<div className="space-y-4">
                <div className="card bg-base-100 shadow-md opacity-90 space-y-4">
                    {recentSchedules.map((schedule) => {
                        const { last_task_date, next_task_date } = calculateTaskDates(
                            new Date(schedule.start_date!),
                            schedule.frequency
                        );

                        return (
                            <div
                                key={schedule.id}
                                className={`card bg-base-100 shadow-md ${schedule.status === "paused" ? "opacity-90" : ""
                                    }`}
                            >
                                <div className="card-body p-4">
                                    {/* Header */}
                                    <div className="flex justify-between items-center mb-2">
                                        <h2 className="text-lg font-bold text-primary">
                                            {schedule.schedule_name}
                                        </h2>
                                        <div
                                            className={`badge text-xs ${schedule.status === "active"
                                                ? "badge-success"
                                                : "badge-warning"
                                                }`}
                                        >
                                            {schedule.status.charAt(0).toUpperCase() +
                                                schedule.status.slice(1)}
                                        </div>
                                    </div>

                                    {/* Details */}
                                    <p className="text-sm text-base-content/70">
                                        Asset:{" "}
                                        <span className="font-semibold">
                                            {schedule.asset_name}
                                        </span>
                                    </p>
                                    <p className="text-sm text-base-content/70">
                                        Freq:{" "}
                                        <span className="font-semibold">
                                            {schedule.frequency}
                                        </span>
                                    </p>
                                    <p className="text-sm text-base-content/70">
                                        Start:{" "}
                                        <span className="font-semibold">
                                            {schedule.start_date
                                                ? new Date(schedule.start_date).toLocaleDateString()
                                                : "—"}
                                        </span>
                                    </p>
                                    <p className="text-sm text-base-content/70">
                                        Next:{" "}
                                        <span className="font-semibold">
                                            {next_task_date.toLocaleDateString()}
                                        </span>
                                    </p>
                                    <p className="text-sm text-base-content/70">
                                        Last:{" "}
                                        <span className="font-semibold">
                                            {last_task_date.toLocaleDateString()}
                                        </span>
                                    </p>

                                    {/* Buttons
                                    <div className="flex justify-between mt-3">
                                        <button className="btn btn-outline btn-xs">Edit</button>
                                        {schedule.status === "active" ? (
                                            <button className="btn btn-outline btn-error btn-xs">
                                                Pause
                                            </button>
                                        ) : (
                                            <button className="btn btn-outline btn-success btn-xs">
                                                Resume
                                            </button>
                                        )}
                                    </div> */}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>) : (
                <div className="col-span-1">
                    <p className="text-sm text-base-content/70">No schedules found.</p>
                </div>
            )}

            {/* View All */}
            {schedules.length > 0 && <div className="text-center pt-2">
                <a href="/home/allschedules" className="link link-primary text-sm font-semibold">
                    View All Schedules →
                </a>
            </div>}
        </div>
    );
};

export default MobileSchedules;
