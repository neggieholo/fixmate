import React from "react";
import { Task } from "@/app/utlis/interfaces";
import UpcomingTasks from "@/app/utlis/UpcomingTasks";
import Link from "next/link";

const MobileTasks = ({ tasks }: { tasks: Task[] }) => {
    const total = tasks.length;
    const active = tasks.filter((t) => t.status === "active").length;
    const overdue = tasks.filter((t) => t.status === "overdue").length;
    const completedToday = tasks.filter((t) => t.status === "completed").length;
    const recentTasks = [...tasks]
        .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
        .slice(0, 5)


    return (
        <section className="space-y-6 pt-20">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                <h2 className="text-xl font-bold text-primary">Tasks Overview</h2>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
                    <Link href="/home/addtask" className="btn btn-primary w-full sm:w-auto">+ New Task</Link>
                </div>
            </div>

            {/* Task Summary Stats */}
            <div className="grid grid-cols-2 gap-3">
                {[
                    { title: "Total Tasks", value: total, color: "text-primary" },
                    { title: "Active", value: active, color: "text-success" },
                    { title: "Overdue", value: overdue, color: "text-error" },
                    { title: "Completed", value: completedToday, color: "text-info" },
                ].map((item, i) => (
                    <div
                        key={i}
                        className={`bg-base-100 rounded-xl p-3 text-center shadow-sm`}
                    >
                        <div className="text-xs font-semibold uppercase opacity-80">
                            {item.title}
                        </div>
                        <div
                            className={`text-xl font-extrabold mt-1 ${item.color}`}
                        >
                            {item.value}
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Tasks */}
            <div className="bg-base-100 rounded-xl shadow-lg p-4">
                <div className="flex justify-between items-center mb-3">
                    <h2 className="text-lg font-bold text-primary">Recent Tasks</h2>
                    {tasks.length > 0 && (
                        <a
                            href="/home/alltasks"
                            className="link link-primary text-sm font-semibold whitespace-nowrap"
                        >
                            View all →
                        </a>
                    )}
                </div>

                <div className="overflow-x-auto">
                    <table className="table table-sm w-full text-sm">
                        <thead>
                            <tr>
                                <th>Task</th>
                                <th>Asset</th>
                                <th>Status</th>
                                <th>Due</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentTasks.length > 0 ? (
                                recentTasks.map((task) => (
                                    <tr key={task.id}>
                                        <td>{task.task_name}</td>
                                        <td>{task.asset_name || "—"}</td>
                                        <td>
                                            <span
                                                className={`badge ${task.status === "completed"
                                                    ? "badge-success"
                                                    : task.status === "active"
                                                        ? "badge-info"
                                                        : task.status === "overdue"
                                                            ? "badge-error"
                                                            : "badge-warning"
                                                    }`}
                                            >
                                                {task.status}
                                            </span>
                                        </td>
                                        <td>
                                            {new Date(task.updated_at).toLocaleDateString("en-GB", {
                                                day: "numeric",
                                                month: "short",
                                            })}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="text-center py-4 text-gray-500">
                                        No recent tasks found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Upcoming Tasks */}
            <div className="bg-base-100 rounded-xl shadow-lg p-4">
                <div className="flex justify-between items-center mb-3">
                    <h2 className="text-lg font-bold text-primary">Upcoming Tasks</h2>
                    {tasks.length > 0 && (
                        <a
                        href="/home/alltasks"
                        className="link link-primary text-xs font-semibold whitespace-nowrap"
                    >
                        View tasks →
                    </a>)}
                </div>

                <UpcomingTasks tasks={tasks} />
            </div>
        </section>
    );
};

export default MobileTasks;
