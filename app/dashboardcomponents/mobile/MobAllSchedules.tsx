"use client";

import React, { useMemo, useState } from "react";
import { Schedule } from "@/app/utlis/interfaces";
import calculateTaskDates from "@/app/utlis/ScheduleHelper";
import Link from "next/link";
import { updateScheduleStatus } from "@/app/utlis/ScheduleHelper";
import { deleteSchedule } from "@/app/utlis/ScheduleHelper";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import ConfirmModal from "@/app/utlis/ConfirmModal";
import { useSearchParams } from "next/navigation";


interface Props {
    schedules: Schedule[];
}

const MobAllSchedules = ({ schedules: initialSchedules }: Props) => {
    const [schedules, setSchedules] = useState(initialSchedules);
    const [search, setSearch] = useState<string>("");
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
        <section className="flex flex-col h-screen bg-base-200 pt-20">
            <div className="p-4 space-y-4 bg-base-200 shrink-0">
                {/* Header */}
                <div className="flex flex-col gap-2 items-start">
                    <h1 className="text-xl font-bold text-primary">
                        Maintenance Schedules
                    </h1>
                    <Link href="/home/addschedule" className="btn btn-primary btn-sm">
                        + New
                    </Link>
                </div>

                <div className="flex flex-col gap-2">
                    {!assetIdParam && (
                        <input
                            type="text"
                            placeholder="Search schedules..."
                            className="input input-bordered w-full"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    )}
                </div>
                {/* All Schedules List */}
                <div className="space-y-4">
                    {filteredSchedules.map((schedule) => {
                        const { last_task_date, next_task_date } = calculateTaskDates(
                            new Date(schedule.start_date!),
                            schedule.frequency
                        );

                        return (
                            <div
                                key={schedule.id}
                                className={`card bg-base-100 shadow-md transition-all ${schedule.status === "paused" ? "opacity-80" : ""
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
                                        <span className="font-semibold">{schedule.asset_name}</span>
                                    </p>
                                    <p className="text-sm text-base-content/70">
                                        Freq:{" "}
                                        <span className="font-semibold">{schedule.frequency}</span>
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

                                    {/* Actions */}
                                    <div className="flex justify-between mt-3">
                                        <button
                                            onClick={() => router.push(`/home/editschedule/${schedule.id}`)}
                                            disabled={loadingId === schedule.id}
                                            className="btn btn-outline btn-xs"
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
                <div className="text-center pb-4">
                    <Link
                        href="/home/schedules"
                        className="link link-primary text-sm font-semibold"
                    >
                        ← Schedules Overview
                    </Link>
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
        </section>
    );
};

export default MobAllSchedules;
