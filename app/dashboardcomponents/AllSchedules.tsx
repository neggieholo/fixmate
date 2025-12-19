"use client";

import React, { useMemo, useState } from "react";
import { Schedule } from "../utlis/interfaces";
import calculateTaskDates from "../utlis/ScheduleHelper";
import Link from "next/link";
import { updateScheduleStatus } from "../utlis/ScheduleHelper";
import { deleteSchedule } from "../utlis/ScheduleHelper";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import ConfirmModal from "../utlis/ConfirmModal";
import { useSearchParams } from "next/navigation";



interface Props {
    schedules: Schedule[];
}

const AllSchedules: React.FC<Props> = ({ schedules: initialSchedules }) => {
    const [search, setSearch] = useState<string>("");
    const [schedules, setSchedules] = useState(initialSchedules);
    const [loadingId, setLoadingId] = useState<number | null>(null);
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [isDeleting, setIsDeleting] = useState<boolean>(false);
    const searchParams = useSearchParams();
    const assetIdParam = searchParams.get("assetId");
    const router = useRouter();

    // Toggle pause/resume
    const handleToggleStatus = async (schedule: Schedule) => {
        const newStatus = schedule.status === "active" ? "paused" : "active";
        try {
            setLoadingId(schedule.id);
            const res = await updateScheduleStatus(schedule.id, newStatus);
            setSchedules((prev) =>
                prev.map((s) =>
                    s.id === schedule.id ? { ...s, status: res.schedule.status } : s
                )
            );
        } catch (err) {
            toast.error("Failed to update schedule status");
        } finally {
            setLoadingId(null);
        }
    };

    // Delete schedule
    const handleDelete = async (id: number | null) => {
        if (!id) return;
        setIsDeleting(true);
        try {
            setLoadingId(id);
            await deleteSchedule(id);
            setSchedules((prev) => prev.filter((s) => s.id !== id));
            toast.success("Schedule deleted successfully");
        } catch (err) {
            toast.error("Failed to delete schedule");
        } finally {
            setIsDeleting(false);
            setIsModalOpen(false);
            setLoadingId(null);
            setDeleteId(null);
        }
    }

    const filteredSchedules = useMemo(() => {
        let list = schedules;
        const term = search.toLowerCase().trim();

        // Filter by assetId if present
        if (assetIdParam) {
            list = list.filter((s) => String(s.asset_id) === assetIdParam);
        }

        // Apply search filter
        if (term) {
            list = list.filter(
                (s) =>
                    s.schedule_name.toLowerCase().includes(term) ||
                    s.asset_name.toLowerCase().includes(term) ||
                    s.frequency.toLowerCase().includes(term)
            );
        }

        return list;
    }, [search, schedules, assetIdParam]);

    
    return (
        <>
            <div className="p-4">
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-primary">
                        All Maintenance Schedules
                    </h1>
                    <div className="flex items-center gap-3">
                        {!assetIdParam && (
                            <input
                                type="text"
                                placeholder="Search schedules..."
                                className="input input-bordered w-56"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        )}
                        <Link href="/home/addschedule" className="btn btn-primary">
                            + Add Schedule
                        </Link>
                    </div>
                </div>
                <nav className="navbar flex justify-end bg-none px-6">
                    <div>
                        <Link href="/home/schedules" className="btn btn-sm btn-ghost">
                            ← Schedules Overview
                        </Link>
                    </div>
                </nav>

                {/* Grid of schedules */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredSchedules.map((schedule) => {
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
                                    {/* Header */}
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

                                    {/* Schedule details */}
                                    <p className="text-sm text-base-content/70">
                                        Linked Asset:{" "}
                                        <span className="font-semibold">{schedule.asset_name}</span>
                                    </p>
                                    <p className="text-sm text-base-content/70">
                                        Frequency:{" "}
                                        <span className="font-semibold">{schedule.frequency}</span>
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

                                    {/* Actions */}
                                    <div className="card-actions justify-between mt-4">
                                        <button
                                            className="btn btn-outline btn-xs"
                                            onClick={() => router.push(`/home/editschedule/${schedule.id}`)}
                                            disabled={loadingId === schedule.id}
                                        >
                                            {loadingId === schedule.id ? "..." : "Edit"}
                                        </button>

                                        <button
                                            disabled={loadingId === schedule.id}
                                            onClick={() => handleToggleStatus(schedule)}
                                            className={`btn btn-outline btn-xs ${schedule.status === "active"
                                                ? "btn-error"
                                                : "btn-success"
                                                }`}
                                        >
                                            {loadingId === schedule.id
                                                ? "..."
                                                : schedule.status === "active"
                                                    ? "Pause"
                                                    : "Resume"}
                                        </button>
                                        <button
                                            disabled={loadingId === schedule.id}
                                            onClick={() => {
                                                setDeleteId(schedule.id);
                                                setIsModalOpen(true);
                                            }}
                                            className="btn btn-error btn-xs"
                                        >
                                            {loadingId === schedule.id ? "..." : "Delete"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
            <ConfirmModal
                message={`Are you sure you want to delete "${schedules.find((s) => s.id === deleteId)?.schedule_name || "this schedule"
                    }"? This action cannot be undone.`}
                onConfirm={() => handleDelete(deleteId)}
                onCancel={() => setIsModalOpen(false)}
                isOpen={isModalOpen}
                buttonText="Delete"
                isLoading={isDeleting}
            />
        </>
        
    );
};

export default AllSchedules;
