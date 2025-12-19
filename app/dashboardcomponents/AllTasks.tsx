'use client'

import React, { useState, useMemo } from "react";
import { Task } from "../utlis/interfaces";
import { toast } from "react-toastify";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Props {
    tasks: Task[];
}

const AllTasks: React.FC<Props> = ({ tasks }) => {
    const [search, setSearch] = useState("");
    const [allTasks, setAllTasks] = useState(tasks);
    const [loadingTasks, setLoadingTasks] = useState<number[]>([]);
    const [completed, setCompleted] = useState<number[]>([]);
    const [statusFilter, setStatusFilter] = useState("All");
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    const router = useRouter();

    // --- FILTERED TASKS ---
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

    // --- FORMAT DATE AND RELATIVE LABEL ---
    const formatDueDate = (dateStr: string) => {
        const date = new Date(dateStr);
        const now = new Date();
        const diffDays = Math.ceil((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

        let label = date.toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
        });

        let color = "badge-ghost";
        if (diffDays <= 0) color = "badge-error";
        else if (diffDays <= 1) color = "badge-warning";
        else if (diffDays <= 3) color = "badge-info";
        else color = "badge-success";

        return <span className={`badge ${color}`}>{label}</span>;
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

            console.log(data);
            toast.success(data.message || "Action performed successfully");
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
        <>
            {/* Header Section */}
            <div className="flex justify-between items-center flex-wrap gap-3">
                <h2 className="text-2xl font-bold text-primary">Tasks</h2>
                <div className="flex items-center gap-3">
                    <input
                        type="text"
                        placeholder="Search tasks..."
                        className="input input-bordered w-56"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <select
                        className="select select-bordered"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option>All</option>
                        <option>Active</option>
                        <option>Completed</option>
                        <option>Overdue</option>
                    </select>
                    <Link href="/home/addtask" className="btn btn-primary">+ New Task</Link>
                </div>
            </div>

            <nav className="navbar flex justify-end bg-none px-6">
                <div>
                    <Link href="/home/tasks" className="btn btn-sm btn-ghost">
                        ← Tasks Overview
                    </Link>
                </div>
            </nav>

            {/* TASK CARDS */}
            {filteredTasks.length === 0 ? (
                <p className="text-center text-gray-500 py-6">No tasks found.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredTasks.map((task) => (
                        <div
                            key={task.id}
                            className="card bg-base-100 shadow-md border border-base-300"
                        >
                            <div className="card-body flex flex-col h-full space-y-2 text-gray-700">
                                <div className="flex justify-between items-center">
                                    <h3 className="font-bold text-lg text-primary">
                                        {task.task_name}
                                    </h3>
                                    <div>
                                        <span className="font-semibold">Due Date:</span>{" "}
                                        {formatDueDate(task.scheduled_date)}
                                    </div>
                                </div>

                                <p className="text-sm">
                                    <span className="font-semibold">Asset:</span>{" "}
                                    {task.asset_name
                                        ? `${task.asset_name} (${task.asset_model || "—"})`
                                        : "—"}
                                </p>
                                <p className="text-sm">
                                    <span className="font-semibold">Status:</span>{" "}
                                    {task.status}
                                </p>

                                <p className="text-sm">
                                    <span className="font-semibold">Scheduled:</span>{" "}
                                    {task.schedule_id ? "Yes" : "No"}
                                </p>
                                {task.schedule_id && (
                                    <div className="mt-auto w-full flex justify-end text-sm text-primary font-semibold">
                                        <Link href={`/home/allschedules?assetId=${task.asset_id}`}>
                                            See Schedule ➔
                                        </Link>                                        
                                    </div>
                                )}

                                <div className="flex gap-2 mt-3">
                                    {completed.includes(task.id) || task.status === "completed" ? (
                                        <p className="text-primary font-bold">✅ Completed</p>
                                        ) : (
                                        <>
                                            <button className="btn btn-sm btn-outline btn-success" 
                                                onClick={() => handleComplete(task)}
                                                disabled={loadingTasks.includes(task.id)}>
                                                {loadingTasks.includes(task.id) && <span className="loading loading-spinner loading-sm"></span>}
                                                Complete
                                            </button>
                                            {task.schedule_id ? (
                                                <button className="btn btn-sm btn-outline btn-warning"
                                                    disabled={loadingTasks.includes(task.id)}
                                                    onClick={() =>
                                                        handleSkipOrDelete(task, task.status === 'skipped' ? 'activate' : 'skip')
                                                    }>
                                                    {loadingTasks.includes(task.id) && <span className="loading loading-spinner loading-sm"></span>}
                                                    {task.status === 'skipped' ? 'Activate' : 'Skip'}
                                                </button>
                                            ) : (
                                                <button 
                                                    disabled={loadingTasks.includes(task.id)}
                                                    className="btn btn-sm btn-outline btn-error" 
                                                    onClick={() => handleSkipOrDelete(task, "skip")}>
                                                    {loadingTasks.includes(task.id) && <span className="loading loading-spinner loading-sm"></span>}
                                                    Delete
                                                </button>
                                            )}
                                                <button className="btn btn-sm btn-outline btn-info"
                                                    onClick={() => router.push(`/home/edittask/${task.id}`)}
                                                    disabled={loadingTasks.includes(task.id)}>
                                                {loadingTasks.includes(task.id) && <span className="loading loading-spinner loading-sm"></span>}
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
        </>
    );
};

export default AllTasks;
