"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Task } from "@/app/utlis/interfaces";
import Link from "next/link";

interface Props {
    task: Task;
}

const MobUpdateTask: React.FC<Props> = ({ task }) => {
    const router = useRouter();
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

    // Initial data (only editable fields)
    const originalData = useMemo(
        () => ({
            task_name: task.task_name || "",
            scheduled_date: task.scheduled_date?.slice(0, 10) || "",
            status: task.status || "active",
            notes: task.notes || "",
            asset_name: task.asset_name || "",
            asset_model: task.asset_model || "",
        }),
        [task]
    );

    const statuses = ["active", "skipped"];

    const [formData, setFormData] = useState(originalData);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // Detect changes
    const hasChanges = useMemo(() => {
        return Object.keys(originalData).some((key) => {
            const a = formData[key as keyof typeof formData];
            const b = originalData[key as keyof typeof originalData];
            return (typeof a === "string" ? a.trim() : a) !==
                (typeof b === "string" ? b.trim() : b);
        });
    }, [formData, originalData]);

    const handleCancel = () => {
        setFormData(originalData);
        toast.info("Form reset to original values");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!hasChanges) {
            toast.info("No changes made");
            return;
        }

        // Prevent backdating scheduled_date
        // const today = new Date();
        // const scheduled = new Date(formData.scheduled_date);
        // if (scheduled < today.setHours(0, 0, 0, 0)) {
        //     toast.error("Scheduled date cannot be in the past.");
        //     return;
        // }

        setIsSubmitting(true);
        try {
            const payload = {
                task_name: formData.task_name,
                scheduled_date: formData.scheduled_date,
                status: formData.status,
                notes: formData.notes,
            };

            console.log("Update Task Payload:", payload);
            const res = await fetch(`${baseUrl}/api/tasks/update/${task.id}`, {
                method: "PUT",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (!res.ok) throw new Error("Failed to update task");

            const data = await res.json();
            toast.success(data.message || "Task updated successfully!");
            router.push("/home/alltasks");
        } catch (err) {
            console.error("Update Task Error:", err);
            toast.error("Failed to update task");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="flex flex-col h-screen bg-base-200 pt-20">
            <div className="w-full max-w-md bg-base-100 rounded-2xl shadow-lg p-6 space-y-4">
                <h2 className="text-2xl font-bold text-primary text-center">Update Schedule</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Title */}
                    <div>
                        <label className="label"><span className="label-text">Task Name</span></label>
                        <input
                            type="text"
                            name="task_name"
                            value={formData.task_name}
                            onChange={handleChange}
                            className="input input-bordered w-full"
                            required
                        />
                    </div>

                    {/* Asset Name (read-only) */}
                    <div>
                        <label className="label"><span className="label-text">Linked Asset</span></label>
                        <input
                            type="text"
                            value={`${formData.asset_name} (${formData.asset_model})`}
                            className="input input-bordered w-full"
                            readOnly
                        />
                    </div>

                    <div>
                        <label className="label"><span className="label-text">Scheduled Date</span></label>
                        <input
                            type="date"
                            name="scheduled_date"
                            value={formData.scheduled_date}
                            onChange={handleChange}
                            className="input input-bordered w-full"
                            required
                            min={new Date().toISOString().split("T")[0]}
                        />
                    </div>

                    {/* Start Date (read-only) */}
                    <div>
                        <label className="label"><span className="label-text">Status</span></label>
                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            className="select select-bordered w-full"
                        >
                            {statuses.map((s) => (
                                <option key={s} value={s}>
                                    {s.charAt(0).toUpperCase() + s.slice(1)}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* End Date (editable) */}
                    <div>
                        <label className="label"><span className="label-text">Notes</span></label>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            className="textarea textarea-bordered w-full"
                            rows={3}
                        ></textarea>
                    </div>
                  
                    {/* Buttons */}
                    <div className="flex flex-col w-full gap-3">
                        <button
                            type="button"
                            className="btn btn-secondary"
                            disabled={isSubmitting || !hasChanges}
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className={`btn btn-primary ${isSubmitting ? "loading" : ""}`}
                            disabled={isSubmitting || !hasChanges}
                        >
                            {isSubmitting ? (
                                <>
                                    <span className="loading loading-spinner loading-sm"></span>
                                    Updating...
                                </>
                            ) : (
                                "Update Task"
                            )}
                        </button>
                    </div>
                </form>
            </div>
            {/* Footer link */}
            <div className="text-center pb-4 mt-5">
                <Link href="/home/alltasks" className="link link-primary text-sm font-semibold">
                    ← All tasks
                </Link>
            </div>
        </section>
    );
};

export default MobUpdateTask;
