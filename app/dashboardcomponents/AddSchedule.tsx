"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Asset } from "@/app/utlis/interfaces";
import SearchableAssetDropdown from "../utlis/ScheduleAssetDropdown";
import { ScheduleFormData } from "@/app/utlis/interfaces";
import { toast } from "react-toastify";

interface Props {
    assets: Asset[];
}

const AddSchedulePage: React.FC<Props> = ({ assets }) => {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState<ScheduleFormData>({
        name: "",
        linked_asset: "",
        frequency: "",
        start_date: "",
        end_date: "",
        status: "active", // ✅ one of the allowed literal values
        notes: "",
    });

    const frequencies = [
        "Daily",
        "Weekly",
        "Every 2 Weeks",
        "Monthly",
        "Quarterly",
        "Yearly",
    ];

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleCancel = () => {
        // Reset form
        setFormData({
            name: "",
            linked_asset: "",
            frequency: "",
            start_date: "",
            end_date: "",
            status: "active",
            notes: "",
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);

        if (!formData.linked_asset) {
            toast.error("Please select an asset for this schedule.");
            return;
        }

        try {
            const res = await fetch(`${baseUrl}/api/schedules/save`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                console.error("Failed to save schedule:", data);
                toast.error("Failed to save schedule: " + data.error);
                return;
            }

            toast.success("Schedule created successfully!");
            console.log("Schedule created:", data.schedule);

            // Reset form
            setFormData({
                name: "",
                linked_asset: "",
                frequency: "",
                start_date: "",
                end_date: "",
                status: "active",
                notes: "",
            });
        } catch (err) {
            console.error("Error submitting schedule:", err);
            toast.error("Something went wrong. Check console.");
        } finally {
            setSaving(false);
        }
    };


    return (
        <section className="flex flex-col h-screen bg-base-200 items-center">
            <h2 className="text-2xl font-bold text-primary text-center">
                New Maintenance Schedule
            </h2>

            <nav className="navbar flex justify-end bg-none px-6">
                <div className="flex justify-between w-full">
                    <Link href="/home/schedules" className="btn btn-sm btn-ghost">
                        ← Schedules Overview
                    </Link>
                    <Link href="/home/allschedules" className="btn btn-sm btn-ghost">
                        ← All Schedules
                    </Link>
                </div>
            </nav>
            <div className="w-[70%]">

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Schedule Title */}
                    <div>
                        <label className="label">
                            <span className="label-text">Schedule Title</span>
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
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

                        {/* Search box */}
                        <SearchableAssetDropdown
                            assets={assets}
                            formData={formData}
                            setFormData={setFormData}
                        />
                    </div>

                    {/* Frequency */}
                    <div>
                        <label className="label">
                            <span className="label-text">Maintenance Frequency</span>
                        </label>
                        <select
                            name="frequency"
                            value={formData.frequency}
                            onChange={handleChange}
                            className="select select-bordered w-full"
                            required
                        >
                            <option value="">Select frequency</option>
                            {frequencies.map((f, i) => (
                                <option key={i} value={f}>
                                    {f}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Start Date */}
                    <div>
                        <label className="label">
                            <span className="label-text">Start Date</span>
                        </label>
                        <input
                            type="date"
                            name="start_date"
                            value={formData.start_date}
                            onChange={handleChange}
                            className="input input-bordered w-full"
                        />
                    </div>
                    <div>
                        <label className="label">
                            <span className="label-text">End Date</span>
                        </label>
                        <input
                            type="date"
                            name="end_date"
                            value={formData.end_date}
                            onChange={handleChange}
                            className="input input-bordered w-full"
                        />
                    </div>

                    {/* Status */}
                    <div>
                        <label className="label">
                            <span className="label-text">Status</span>
                        </label>
                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            className="select select-bordered w-full"
                        >
                            <option value="active">Active</option>
                            <option value="paused">Paused</option>
                        </select>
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
                            placeholder="Optional notes about the schedule"
                        />
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-between pt-2">
                        <button className="btn btn-secondary w-[48%]" disabled={saving} onClick={handleCancel}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary w-[48%]" disabled={saving}>
                            {saving ? (
                                <>
                                    <span className="loading loading-spinner loading-sm"></span>
                                    Saving...
                                </>
                            ) : (
                                "Save"
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default AddSchedulePage;
