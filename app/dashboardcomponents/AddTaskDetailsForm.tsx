"use client";

import React, { useState } from "react";
import { toast } from "react-toastify";
import { SuggestedTask } from "@/app/utlis/interfaces";
import Link from "next/link";

interface ScheduleDetailsPageProps {
  task: SuggestedTask;
  assetName: string;
  assetId: number;
  onBack: () => void;
}

const AddTaskDetailsForm: React.FC<ScheduleDetailsPageProps> = ({
  task,
  assetName,
  assetId,
  onBack,
}) => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: task.name,
    standardValue: task.standard_value
      ? task.standard_value + (task.unit ? ` ${task.unit}` : "")
      : "",
    notes: task.remarks ?? "",
    due_date: "",
    status: "active",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch(`${baseUrl}/api/tasks/save`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          asset_id: assetId,
          task_name: formData.name,
          scheduled_date: formData.due_date,
          standard_value: formData.standardValue,
          notes: formData.notes,
          status: formData.status,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        console.error("Failed to save task:", data);
        toast.error("Failed to save task: " + data.error);
        return;
      }

      toast.success("Task saved successfully!");
    } catch (err) {
      console.error("Error submitting task:", err);
      toast.error("Something went wrong. Check console.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="flex flex-col h-screen bg-base-200 items-center">
      <h2 className="text-2xl font-bold text-primary text-center mt-4 mb-6">
        Add Maintenance Task
      </h2>

      <nav className="navbar flex justify-end bg-none px-6 mb-4 w-full">
        <div className="flex justify-between w-full">
          <Link href="/home/tasks" className="btn btn-sm btn-ghost">
            ← Tasks Overview
          </Link>
          <button className="btn btn-sm btn-ghost" onClick={onBack}>
            ← Back to Task Select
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
              placeholder="Optional notes about the task"
            />
          </div>

          {/* Due Date */}
          <div>
            <label className="label">
              <span className="label-text">Due Date</span>
            </label>
            <input
              type="date"
              name="due_date"
              value={formData.due_date}
              onChange={handleChange}
              className="input input-bordered w-full"
              required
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
              onClick={onBack}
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

export default AddTaskDetailsForm;
