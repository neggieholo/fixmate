import React from "react";
import Link from "next/link";
import { Schedule } from "../utlis/interfaces";
import calculateTaskDates from "../utlis/ScheduleHelper";

interface Props {
    schedules: Schedule[];
}

const Schedules = ({ schedules }: Props) => {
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
        <>
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-primary">
                    Maintenance Schedules
                </h1>
                <Link href="/home/addschedule" className="btn btn-primary btn-sm">
                    + New Schedule
                </Link>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
                {[
                    { title: "Total Schedules", value: total, color: "text-primary" },
                    { title: "Active", value: active, color: "text-success" },
                    { title: "Paused", value: paused, color: "text-warning" },
                    { title: "Pending", value: upcoming, color: "text-info" },
                    { title: "Ongoing", value: ongoing, color: "text-secondary" },
                ].map((item, i) => (
                    <div
                        key={i}
                        className="card bg-base-100 shadow-md rounded-xl transition-transform hover:scale-[1.02]"
                    >
                        <div className="card-body text-center p-4">
                            <h2 className="text-lg font-semibold">{item.title}</h2>
                            <p className={`text-3xl font-bold ${item.color}`}>
                                {item.value ?? "—"}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Schedule Cards */}
            <h2 className="text-xl font-bold text-primary">
                Recent Schedules
            </h2>
            {schedules.length > 0 ? (<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recentSchedules.map((schedule) => {
                    const { last_task_date, next_task_date } = calculateTaskDates(
                        new Date(schedule.start_date!),
                        schedule.frequency
                    );

                    return (
                        <div
                            key={schedule.id}
                            className={`card bg-base-100 shadow-md hover:shadow-lg transition-all ${schedule.status === "paused" ? "opacity-80" : ""
                                }`}
                        >
                            <div className="card-body">
                                <div className="flex justify-between items-center mb-2">
                                    <h2 className="text-xl font-bold text-primary">
                                        {schedule.schedule_name}
                                    </h2>
                                    <div
                                        className={`badge ${schedule.status === "active"
                                            ? "badge-success"
                                            : "badge-warning"
                                            }`}
                                    >
                                        {schedule.status.charAt(0).toUpperCase() +
                                            schedule.status.slice(1)}
                                    </div>
                                </div>

                                <p className="text-sm text-base-content/70">
                                    Linked Asset:{" "}
                                    <span className="font-semibold">
                                        {schedule.asset_name}
                                    </span>
                                </p>
                                <p className="text-sm text-base-content/70">
                                    Frequency:{" "}
                                    <span className="font-semibold">
                                        {schedule.frequency}
                                    </span>
                                </p>
                                <p className="text-sm text-base-content/70">
                                    Start Date:{" "}
                                    <span className="font-semibold">
                                        {schedule.start_date
                                            ? new Date(schedule.start_date).toLocaleDateString()
                                            : "—"}
                                    </span>
                                </p>
                                <p className="text-sm text-base-content/70">
                                    End Date:{" "}
                                    <span className="font-semibold">
                                        {schedule.end_date
                                            ? new Date(schedule.end_date).toLocaleDateString()
                                            : "Continuous"}
                                    </span>
                                </p>

                                {/* New derived fields */}
                                <p className="text-sm text-base-content/70">
                                    Last Task:{" "}
                                    <span className="font-semibold">
                                        {last_task_date.toLocaleDateString()}
                                    </span>
                                </p>
                                <p className="text-sm text-base-content/70">
                                    Next Task:{" "}
                                    <span className="font-semibold">
                                        {next_task_date.toLocaleDateString()}
                                    </span>
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>) :
                <div className="col-span-1">
                    <p className="text-sm text-base-content/70">No schedules found.</p>
                </div>
            }

            {/* View All */}
            {schedules.length > 0 && <div className="text-center mt-10">
                <Link
                    href="/home/allschedules"
                    className="link link-primary text-lg font-semibold"
                >
                    View All Schedules →
                </Link>
            </div>}
        </>
    );
};

export default Schedules;
