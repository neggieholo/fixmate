'use client'

import React, { useState, useMemo } from "react";
import { Task } from "@/app/utlis/interfaces";
import Link from "next/link";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

interface Props {
    tasks: Task[];
}

const MobileAllTasks: React.FC<Props> = ({ tasks }) => {
    const [search, setSearch] = useState("");
    const [allTasks, setAllTasks] = useState(tasks);
    const [completed, setCompleted] = useState<number[]>([]);
    const [loadingTasks, setLoadingTasks] = useState<number[]>([]);
    const [statusFilter, setStatusFilter] = useState("All");
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    const router = useRouter();

    // --- Filtered tasks based on search & status ---
    const filteredTasks = useMemo(() => {
            return allTasks.filter((task) => {
                const matchesSearch =
                    task.task_name.toLowerCase().includes(search.toLowerCase()) ||
                    task.asset_model?.toLowerCase().includes(search.toLowerCase());
    
                const matchesStatus =
                    statusFilter === "All" || task.status === statusFilter.toLowerCase();
    
                return matchesSearch && matchesStatus;
            });
        }, [allTasks, search, statusFilter]);

    // --- Format due date with badge color ---
    const formatDueDate = (dateStr: string) => {
        const date = new Date(dateStr);
        const now = new Date();
        const diffDays = Math.ceil((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

        let color = "badge-ghost";
        if (diffDays < 0) color = "badge-error";
        else if (diffDays <= 1) color = "badge-warning";
        else if (diffDays <= 3) color = "badge-info";
        else color = "badge-success";

        return <span className={`badge ${color}`}>{date.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span>;
    };

    const handleSkipOrDelete = async (task: Task, action: "skip" | "activate") => {
            setLoadingTasks((prev) => [...prev, task.id]);
            try {
                const res = await fetch(`${baseUrl}/api/tasks/${task.id}/skip`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify({ action }),
                });
    
                console.log("task and action", task, action);
                const data = await res.json();
                if (!res.ok) throw new Error(data.error || "Failed");
    
                console.log(data.message);
                // Update UI
                if (!task.schedule_id) {
                    // standalone deleted
                    setAllTasks((prev) => prev.filter((t) => t.id !== task.id));
                } else {
                    // scheduled skipped
                    setAllTasks((prev) =>
                        prev.map((t) => (t.id === task.id ? data.task : t))
                    );
                }
            } catch (err: any) {
                console.error(err);
                toast.error(err.message || "Error performing action");
            } finally {
                setLoadingTasks((prev) => prev.filter((id) => id !== task.id));
            }
        };
        
    const handleComplete = async (task: Task) => {
        setLoadingTasks((prev) => [...prev, task.id]);
        try {
            const res = await fetch(`${baseUrl}/api/tasks/${task.id}/complete`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Failed to complete task");

            toast.success("Task marked as completed!");

            setAllTasks((prev) =>
                prev.map((t) => (t.id === task.id ? data.task : t))
            );
            setCompleted((prev) => [...prev, task.id]);
        } catch (err: any) {
            console.error(err);
            toast.error(err.message || "Error completing task");
        } finally {
            setLoadingTasks((prev) => prev.filter((id) => id !== task.id));
        }
    };


    return (
        <section className="space-y-6 pt-20">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                <h2 className="text-xl font-bold text-primary">Tasks</h2>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
                    <input
                        type="text"
                        placeholder="Search tasks..."
                        className="input input-bordered w-full sm:w-40"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <select
                        className="select select-bordered w-full sm:w-auto"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option>All</option>
                        <option>Active</option>
                        <option>Completed</option>
                        <option>Overdue</option>
                    </select>
                    <Link href="/home/addtask" className="btn btn-primary w-full sm:w-auto">+ New</Link>
                </div>
            </div>

            {/* Task Cards */}
            {filteredTasks.length === 0 ? (
                <p className="text-center text-gray-500 py-6">No tasks found.</p>
            ) : (
                <div className="flex flex-col gap-4">
                    {filteredTasks.map((task) => (
                        <div
                            key={task.id}
                            className="card bg-base-100 shadow-md border border-base-300"
                        >
                            <div className="card-body flex flex-col h-full space-y-2 text-tertiary">
                                {/* Task name & due date */}
                                <div className="flex justify-between items-center">
                                    <h3 className="font-bold text-lg text-primary">{task.task_name}</h3>
                                    <div>
                                        <span className="font-semibold">Due Date:</span>{" "}
                                        {formatDueDate(task.scheduled_date)}
                                    </div>
                                </div>

                                {/* Asset info */}
                                <p className="text-sm">
                                    <span className="font-semibold">Asset:</span>{" "}
                                    {task.asset_name
                                        ? `${task.asset_name} (${task.asset_model || "—"})`
                                        : "—"}
                                </p>

                                {/* Status */}
                                <p className="text-sm">
                                    <span className="font-semibold">Status:</span> {task.status}
                                </p>

                                {/* Scheduled */}
                                <p className="text-sm">
                                    <span className="font-semibold">Scheduled:</span>{" "}
                                    {task.schedule_id ? "Yes" : "No"}
                                </p>

                                {/* See Schedule link */}
                                {task.schedule_id && (
                                    <div className="mt-auto w-full flex justify-end text-sm text-primary font-semibold">
                                        <Link href={`/home/allschedules?assetId=${task.asset_id}`}>
                                            See Schedule ➔
                                        </Link> 
                                    </div>
                                )}

                                {/* Actions */}
                                <div className="flex gap-2 mt-3 flex-wrap">
                                    {completed.includes(task.id) || task.status === "completed" ? (
                                        <p className="text-primary font-bold">✅ Completed</p>
                                    ) : (
                                        <>
                                            <button
                                                className="btn btn-sm btn-outline btn-success"
                                                onClick={() => handleComplete(task)}
                                                disabled={loadingTasks.includes(task.id)}
                                            >
                                                {loadingTasks.includes(task.id) && (
                                                    <span className="loading loading-spinner loading-sm"></span>
                                                )}
                                                Complete
                                            </button>

                                            {task.schedule_id ? (
                                                <button
                                                    className="btn btn-sm btn-outline btn-warning"
                                                    disabled={loadingTasks.includes(task.id)}
                                                    onClick={() =>
                                                        handleSkipOrDelete(
                                                            task,
                                                            task.status === "skipped" ? "activate" : "skip"
                                                        )
                                                    }
                                                >
                                                    {loadingTasks.includes(task.id) && (
                                                        <span className="loading loading-spinner loading-sm"></span>
                                                    )}
                                                    {task.status === "skipped" ? "Activate" : "Skip"}
                                                </button>
                                            ) : (
                                                <button
                                                    className="btn btn-sm btn-outline btn-error"
                                                    disabled={loadingTasks.includes(task.id)}
                                                    onClick={() => handleSkipOrDelete(task, "skip")}
                                                >
                                                    {loadingTasks.includes(task.id) && (
                                                        <span className="loading loading-spinner loading-sm"></span>
                                                    )}
                                                    Delete
                                                </button>
                                            )}

                                            <button
                                                className="btn btn-sm btn-outline btn-info"
                                                onClick={()=> router.push(`/home/edittask/${task.id}`)}
                                                disabled={loadingTasks.includes(task.id)}
                                            >
                                                {loadingTasks.includes(task.id) && (
                                                    <span className="loading loading-spinner loading-sm"></span>
                                                )}
                                                Edit
                                            </button>
                                        </>
                                    )}
                                </div>

                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
};

export default MobileAllTasks;
