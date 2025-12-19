import React from "react";
import { Task } from "../utlis/interfaces";
import UpcomingTasks from "../utlis/UpcomingTasks";
import Link from "next/link";

const Tasks = ({ tasks }: { tasks: Task[] }) => {
    const total = tasks.length;
    const active = tasks.filter((t) => t.status === "active").length;
    const overdue = tasks.filter((t) => t.status === "overdue").length;
    const completedToday = tasks.filter((t) => t.status === "completed").length;
    const recentTasks = [...tasks]
        .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
        .slice(0, 5);


    return (
        <>
            {/* Header Section */}
            <div className="flex justify-between items-center flex-wrap gap-3">
                <h2 className="text-2xl font-bold text-primary">Tasks Overview</h2>
                <div className="flex items-center gap-3">
                    <Link href="/home/addtask" className="btn btn-primary">+ New Task</Link>
                </div>
            </div>

            {/* Task Summary Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {[
                    { title: "Total Tasks", value: total, color: "text-primary" },
                    { title: "Active", value: active, color: "text-success" },
                    { title: "Overdue", value: overdue, color: "text-error" },
                    { title: "Completed Today", value: completedToday, color: "text-info" },
                ].map((item, i) => (
                    <div key={i} className="stat bg-base-100 rounded-lg p-4">
                        <div className="stat-title text-sm font-bold uppercase">{item.title}</div>
                        <div className={`stat-value ${item.color} text-2xl font-extrabold`}>
                            {item.value}
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Tasks */}
            <div className="bg-base-100 rounded-xl shadow-lg p-6">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-primary">Recent Tasks</h2>
                    {tasks.length > 0 && (
                        <a
                            href="/home/alltasks"
                            className="link link-primary text-base font-semibold"
                        >
                            View all →
                        </a>)}
                </div>

                <div className="overflow-x-auto">
                    <table className="table w-full text-base">
                        <thead>
                            <tr>
                                <th className="text-lg font-semibold">Task</th>
                                <th className="text-lg font-semibold">Asset</th>
                                <th className="text-lg font-semibold">Status</th>
                                <th className="text-lg font-semibold">Due Date</th>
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
            <div className="bg-base-100 rounded-xl shadow-lg p-6">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-primary">Upcoming Tasks</h2>
                    {tasks.length > 0 && (
                        <a
                            href="/home/alltasks"
                            className="link link-primary text-sm font-semibold"
                        >
                            View tasks →
                        </a>)}
                </div>

                <UpcomingTasks tasks={tasks} />
            </div>
        </>
    );
};

export default Tasks;
