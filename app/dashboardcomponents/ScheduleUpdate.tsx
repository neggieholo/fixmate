"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Schedule } from "@/app/utlis/interfaces";
import Link from "next/link";

interface Props {
    schedule: Schedule;
}

const UpdateSchedulePage: React.FC<Props> = ({ schedule }) => {
    const router = useRouter();
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

    // Original schedule data for change detection
    const originalData = useMemo(
        () => ({
            title: schedule.schedule_name || "",       // editable
            asset_name: schedule.asset_name || "",    // read-only
            asset_model: schedule.asset_model || "",  // read-only
            frequency: schedule.frequency || "daily", // editable
            start_date: schedule.start_date?.slice(0, 10) || "", // read-only
            end_date: schedule.end_date?.slice(0, 10) || "",     // editable
            status: schedule.status || "active",      // read-only
            notes: schedule.notes || "",              // editable
            standard_value: schedule.standard_value || "",  
        }),
        [schedule]
    );

    const frequencies = [
        "Daily",
        "Weekly",
        "Every 2 Weeks",
        "Monthly",
        "Quarterly",
        "Yearly",
    ];

    const [formData, setFormData] = useState(originalData);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // Check if form changed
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

        setIsSubmitting(true);
        try {
            // Include standard_value and unit in payload
            const payload = {
                schedule_name: formData.title,
                end_date: formData.end_date,
                notes: formData.notes,
                frequency: formData.frequency,
                standard_value: formData.standard_value
            };

            const res = await fetch(`${baseUrl}/api/schedules/update/${schedule.id}`, {
                method: "PUT",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (!res.ok) throw new Error("Failed to update schedule");

            const data = await res.json();
            toast.success(data.message);
            router.push("/home/allschedules");
        } catch (err) {
            console.error(err);
            toast.error("Failed to update schedule");
        } finally {
            setIsSubmitting(false);
        }
    };


    return (
        <>
            <h2 className="text-2xl font-bold text-primary text-center">Update Schedule</h2>
            <nav className="navbar flex justify-end bg-none px-6">
                <div>
                    <Link href="/home/allschedules" className="btn btn-sm btn-ghost">
                        ← Schedules
                    </Link>
                </div>
            </nav>

            <div className="flex justify-center">
                <form onSubmit={handleSubmit} className="w-[70%] bg-base-200 rounded-xl shadow-md p-4 space-y-4">
                    {/* Title */}
                    <div>
                        <label className="label"><span className="label-text">Title</span></label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            className="input input-bordered w-full"
                            required
                        />
                    </div>

                    {/* Asset Name (read-only) */}
                    <div>
                        <label className="label"><span className="label-text">Asset Name</span></label>
                        <input
                            type="text"
                            value={`${schedule.asset_name} (${schedule.asset_model})`}
                            className="input input-bordered w-full bg-gray-100"
                            readOnly
                        />
                    </div>

                    {/* Frequency */}
                    <div>
                        <label className="label"><span className="label-text">Maintenance Frequency</span></label>
                        <select
                            name="frequency"
                            value={formData.frequency}
                            onChange={handleChange}
                            className="select select-bordered w-full"
                            required
                        >
                            <option value="">Select frequency</option>
                            {frequencies.map((f, i) => (
                                <option key={i} value={f}>{f}</option>
                            ))}
                        </select>
                    </div>

                    {/* Standard Value (editable) */}
                    <div className="flex gap-2">
                        <div className="flex-1">
                            <label className="label"><span className="label-text">Standard Value</span></label>
                            <input
                                type="text"
                                name="standard_value"
                                value={formData.standard_value}
                                onChange={handleChange}
                                className="input input-bordered w-full"
                            />
                        </div>
                    </div>

                    {/* Start Date (read-only) */}
                    <div>
                        <label className="label"><span className="label-text">Start Date</span></label>
                        <input
                            type="date"
                            value={schedule.start_date?.slice(0, 10)}
                            className="input input-bordered w-full bg-gray-100"
                            readOnly
                        />
                    </div>

                    {/* End Date (editable) */}
                    <div>
                        <label className="label"><span className="label-text">End Date</span></label>
                        <input
                            type="date"
                            name="end_date"
                            value={formData.end_date}
                            onChange={handleChange}
                            className="input input-bordered w-full"
                        />
                    </div>

                    {/* Status (read-only) */}
                    <div>
                        <label className="label"><span className="label-text">Status</span></label>
                        <input
                            type="text"
                            value={schedule.status}
                            className="input input-bordered w-full bg-gray-100"
                            readOnly
                        />
                    </div>

                    {/* Notes (editable) */}
                    <div>
                        <label className="label"><span className="label-text">Notes</span></label>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            className="textarea textarea-bordered w-full"
                            rows={4}
                        ></textarea>
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-between w-full">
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
                            {isSubmitting ? "Updating..." : "Update Schedule"}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
};

export default UpdateSchedulePage;
