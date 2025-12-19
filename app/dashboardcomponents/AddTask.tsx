"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Asset, TaskFormData } from "@/app/utlis/interfaces";
import TaskAssetDropdown from "../utlis/TaskAssetDropdown";
import { toast } from "react-toastify";

interface Props {
    assets: Asset[];
}

const AddTaskPage: React.FC<Props> = ({ assets }) => {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    const [saving, setSaving] = useState(false);

    const [formData, setFormData] = useState<TaskFormData>({
        asset_id: null,
        task_name: "",
        scheduled_date: "",
        status: "active",
        notes: "",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleCancel = () => {
        setFormData({
            asset_id: null,
            task_name: "",
            scheduled_date: "",
            status: "active",
            notes: "",
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);

        if (!formData.asset_id) {
            toast.error("Please select an asset for this task.");
            setSaving(false);
            return;
        }

        // const today = new Date();
        // const tomorrow = new Date(today);
        // tomorrow.setDate(today.getDate() + 1);

        // const scheduled = new Date(formData.scheduled_date);

        // if (scheduled < tomorrow.setHours(0, 0, 0, 0)) {
        //     toast.error("Scheduled date must be from tomorrow onward.");
        //     setSaving(false);
        //     return;
        // }

        try {
            const res = await fetch(`${baseUrl}/api/tasks/save`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                console.error("Failed to save task:", data);
                toast.error("Failed to save task: " + data.error);
                return;
            }

            toast.success("Task created successfully!");
            console.log("Task created:", data.task);

            setFormData({
                asset_id: null,
                task_name: "",
                scheduled_date: "",
                status: "active",
                notes: "",
            });
        } catch (err) {
            console.error("Error submitting task:", err);
            toast.error("Something went wrong. Check console.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <section className="flex flex-col h-screen bg-base-200 items-center">
            <h2 className="text-2xl font-bold text-primary text-center">
                New Maintenance Task
            </h2>

            <nav className="navbar flex justify-end bg-none px-6">
                <div className="flex justify-between w-full">
                    <Link href="/home/tasks" className="btn btn-sm btn-ghost">
                        ← Tasks Overview
                    </Link>
                    <Link href="/home/alltasks" className="btn btn-sm btn-ghost">
                        ← All Tasks
                    </Link>
                </div>
            </nav>

            <div className="w-[70%]">
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Task Title */}
                    <div>
                        <label className="label">
                            <span className="label-text">Task Title</span>
                        </label>
                        <input
                            type="text"
                            name="task_name"
                            value={formData.task_name}
                            onChange={handleChange}
                            className="input input-bordered w-full"
                            required
                        />
                    </div>

                    {/* Linked Asset */}
                    <div>
                        <label className="label">
                            <span className="label-text">Linked Asset</span>
                        </label>
                        <TaskAssetDropdown
                            assets={assets}
                            formData={formData}
                            setFormData={setFormData}
                        />
                    </div>

                    {/* Scheduled Date */}
                    <div>
                        <label className="label">
                            <span className="label-text">Scheduled Date</span>
                        </label>
                        <input
                            type="date"
                            name="scheduled_date"
                            value={formData.scheduled_date}
                            onChange={handleChange}
                            className="input input-bordered w-full"
                            required
                            min={new Date(Date.now() + 86400000).toISOString().split("T")[0]}
                        />
                    </div>

                    
                    {/* Notes */}
                    <div>
                        <label className="label">
                            <span className="label-text">Notes</span>
                        </label>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            className="textarea textarea-bordered w-full"
                            rows={3}
                            placeholder="Optional notes about the task"
                        />
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-between pt-2">
                        <button
                            type="button"
                            className="btn btn-secondary w-[48%]"
                            disabled={saving}
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="btn btn-primary w-[48%]"
                            disabled={saving}
                        >
                            {saving ? (
                                <>
                                    <span className="loading loading-spinner loading-sm"></span>
                                    Saving...
                                </>
                            ) : (
                                "Save Task"
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default AddTaskPage;
