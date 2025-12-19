"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Asset, ScheduleFormData } from "@/app/utlis/interfaces";
import SearchableAssetDropdown from "@/app/utlis/ScheduleAssetDropdown";
import { toast } from "react-toastify";

interface Props {
    assets: Asset[];
}

const MobAddSchedulePage: React.FC<Props> = ({ assets }) => {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState<ScheduleFormData>({
        name: "",
        linked_asset: "",
        frequency: "",
        start_date: "",
        end_date: "",
        status: "active",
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
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                toast.error("Failed to save schedule: " + data.error);
                return;
            }

            toast.success("Schedule created successfully!");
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
        <section className="flex flex-col min-h-screen bg-base-200 pt-20 px-3 sm:px-0">
            <div className="w-full sm:max-w-md bg-base-100 rounded-2xl shadow-md p-5 sm:p-6 space-y-4 mx-auto">
                <h2 className="text-xl sm:text-2xl font-bold text-primary text-center">
                    New Maintenance Schedule
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] sm:max-h-none">
                    {/* Schedule Title */}
                    <div className="overflow-y-auto">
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

                        {/* Start / End Dates */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                        <button className="btn btn-secondary w-full sm:w-1/2" onClick={handleCancel} disabled={saving}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary w-full sm:w-1/2" disabled={saving}>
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

            <div className="text-center pb-6 flex flex-col gap-3 mt-5">
                <Link href="/home/schedules" className="link link-primary text-sm font-semibold">
                    ← Back to Schedules Overview
                </Link>
                <Link href="/home/allschedules" className="link link-primary text-sm font-semibold">
                    ← Back to All Schedules
                </Link>
            </div>
        </section>
    );
};

export default MobAddSchedulePage;
