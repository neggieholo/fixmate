"use client";

import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { SuggestedTask } from "@/app/utlis/interfaces";
import Link from "next/link";

interface ScheduleDetailsPageProps {
  task: SuggestedTask;
  assetName: string;
  assetId: number;
  onBack: () => void;
//   onSubmitSuccess?: () => void;
}

const frequencies = [
  "Daily",
  "Weekly",
  "Every 2 Weeks",
  "Monthly",
  "Quarterly",
  "Yearly",
];

const ScheduleDetailsPage: React.FC<ScheduleDetailsPageProps> = ({
  task,
  assetName,
  assetId,
//   onSubmitSuccess,
  onBack
}) => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: task.name,
    standardValue: task.standard_value
      ? task.standard_value + (task.unit ? ` ${task.unit}` : "")
      : "",
    notes: task.remarks ?? "",
    frequency: "",
    start_date: "",
    end_date: "",
    status: "active",
  });


  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCancel = () => {
    setFormData({
      name: task.name,
      standardValue: task.standard_value
      ? task.standard_value + (task.unit ? ` ${task.unit}` : "")
      : "",
      notes: task.remarks ?? "",
      frequency: "",
      start_date: "",
      end_date: "",
      status: "active",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch(`${baseUrl}/api/schedules/save`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          asset_id: assetId,
          name: formData.name,
          standard_value: formData.standardValue,
          notes: formData.notes,
          frequency: formData.frequency,
          start_date: formData.start_date,
          end_date: formData.end_date,
          status: formData.status,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        console.error("Failed to save schedule:", data);
        toast.error("Failed to save schedule: " + data.error);
        return;
      }

      toast.success("Schedule saved successfully!");
    //   if (onSubmitSuccess) onSubmitSuccess();
    } catch (err) {
      console.error("Error submitting schedule:", err);
      toast.error("Something went wrong. Check console.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="flex flex-col h-screen bg-base-200 items-center">
      <h2 className="text-2xl font-bold text-primary text-center mt-4 mb-6">
        Add Maintenance Schedule
      </h2>

      <nav className="navbar flex justify-end bg-none px-6 mb-4 w-full">
        <div className="flex justify-between w-full">
          <Link href="/home/schedules" className="btn btn-sm btn-ghost">
            ← Schedules Overview
          </Link>
          <button className="btn btn-sm btn-ghost" onClick={onBack}>
               ← Back to Schedule Task Select
          </button>
        </div>
      </nav>

      <div className="w-[70%]">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Maintenance Name */}
          <div>
            <label className="label">
              <span className="label-text">Maintenance</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              readOnly
              className="input input-bordered w-full bg-base-200 cursor-not-allowed"
            />
          </div>

          {/* Linked Asset */}
          <div>
            <label className="label">
              <span className="label-text">Linked Asset</span>
            </label>
            <input
              type="text"
              name="assetName"
              value={assetName}
              readOnly
              className="input input-bordered w-full bg-base-200 cursor-not-allowed"
            />
          </div>

          {/* Standard Value */}
          <div>
            <label className="label">
              <span className="label-text">Standard Value</span>
            </label>
            <input
              type="text"
              name="standardValue"
              value={formData.standardValue}
              onChange={handleChange}
              className="input input-bordered w-full"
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
              placeholder="Optional notes about the schedule"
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

          {/* End Date */}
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
                "Save"
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ScheduleDetailsPage;
