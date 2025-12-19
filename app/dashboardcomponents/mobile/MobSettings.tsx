'use client';

import React, { useRef, useState } from "react";
import { User, UserFormData } from "@/app/utlis/interfaces";
import { FiUser } from "react-icons/fi";
import { timezones } from "@/app/utlis/TimesZones";
import { toast } from "react-toastify";
import { useUser } from "@/app/utlis/UserContext";
import {
    saveProfile,
    savePreferences,
    saveAppearance,
    saveTimezone,
} from "@/app/utlis/SettingsFunctions";

interface SettingsProps {
    user: User;
}

const MobileSettings: React.FC<SettingsProps> = ({ user }) => {
    const photoInputRef = useRef<HTMLInputElement>(null);
    const { refreshUser } = useUser();
    const [savingProfile, setSavingProfile] = useState(false);
    const [savingPreferences, setSavingPreferences] = useState(false);
    const [savingAppearance, setSavingAppearance] = useState(false);
    const [savingTimezone, setSavingTimezone] = useState(false);
    const [showPasswordFields, setShowPasswordFields] = useState(false);
    const [formData, setFormData] = useState<UserFormData>({
        name: user.name,
        oldpassword: "",
        newpassword: "",
        photo: null,
        photoUrl: user.photo,
        preferences: {
            task_generation_notifications: user.preferences?.task_generation_notifications ?? false,
            notify_prompt: user.preferences?.notify_prompt ?? false,
            prompt_period: user.preferences?.prompt_period ?? "one_day",
            overdue_task_notifications: user.preferences?.overdue_task_notifications ?? false,
            theme: user.preferences?.theme ?? "light",
        }, 
        timezone: user.timezone,
    });

    const handleChange = (field: keyof UserFormData, value: any) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handlePreferencesChange = (
        field: keyof UserFormData["preferences"],
        value: any
    ) => {
        setFormData((prev) => ({
            ...prev,
            preferences: { ...prev.preferences, [field]: value },
        }));
    };

    // Save handlers
    const handleSaveProfile = async () => {
        await saveProfile({ formData, setFormData, toast, setSavingProfile });
        await refreshUser();
        if (photoInputRef.current) {
            photoInputRef.current.value = "";
        }
      };
      const handleSaveAppearance = async () => {
        await saveAppearance({ formData, setFormData, toast, setSavingAppearance });
        await refreshUser();
      };
      const handleSaveTimezone = async () => {
        await saveTimezone({ formData, setFormData, toast, setSavingTimezone });
        await refreshUser();
      };
      const handleSavePreferences = async () => {
        await savePreferences({ formData, setFormData, toast, setSavingPreferences });
        await refreshUser();
      };

    return (
        <section className="flex flex-col p-4 space-y-6 bg-base-200 min-h-screen">
            <h2 className="text-xl font-bold text-primary text-center">Settings</h2>

            {/* Profile Information */}
            <div className="bg-base-100 rounded-xl shadow-md p-4 space-y-3">
                <h3 className="text-lg font-semibold text-primary">Profile Information</h3>

                <div className="flex flex-col items-center space-y-4">
                    {formData.photoUrl ? (
                        <img
                            src={formData.photoUrl}
                            alt="Profile"
                            className="h-32 w-32 rounded-full object-cover"
                        />
                    ) : (
                        <div className="h-32 w-32 rounded-full bg-primary/20 flex items-center justify-center text-primary text-4xl">
                            <FiUser />
                        </div>
                    )}

                    <div className="w-full space-y-3">
                        <div>
                            <label className="label text-sm font-semibold">Name</label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => handleChange("name", e.target.value)}
                                className="input input-bordered w-full"
                            />
                        </div>

                        <div>
                            <label className="label text-sm font-semibold">Profile Photo</label>
                            <input
                                ref={photoInputRef}
                                type="file"
                                accept="image/*"
                                onChange={(e) =>
                                    handleChange("photo", e.target.files?.[0] || null)
                                }
                                className="file-input file-input-bordered w-full"
                            />
                        </div>

                        {user.provider === "local" && (
                            <div>
                                {!showPasswordFields ? (
                                    <button
                                        className="btn btn-outline btn-sm w-full"
                                        onClick={() => setShowPasswordFields(true)}
                                    >
                                        Change Password
                                    </button>
                                ) : (
                                    <div className="space-y-2">
                                        <input
                                            type="password"
                                            placeholder="Old Password"
                                            value={formData.oldpassword}
                                            onChange={(e) => handleChange("oldpassword", e.target.value)}
                                            className="input input-bordered w-full"
                                        />
                                        <input
                                            type="password"
                                            placeholder="New Password"
                                            value={formData.newpassword}
                                            onChange={(e) => handleChange("newpassword", e.target.value)}
                                            className="input input-bordered w-full"
                                        />
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                <button
                    className="btn btn-primary btn-sm w-full mt-3"
                    disabled={savingProfile}
                    onClick={handleSaveProfile}
                >
                    {savingProfile ? (
                        <>
                            <span className="loading loading-spinner loading-sm"></span>
                            Saving...
                        </>
                    ) : (
                        "Save Changes"
                    )}
                </button>
            </div>

            {/* Notification Preferences */}
            <div className="bg-base-100 rounded-xl shadow-md p-4 space-y-3">
                <h3 className="text-lg font-semibold text-primary">Notification Preferences</h3>
                <div className="space-y-3 text-sm">
                    <label className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            className="checkbox checkbox-primary"
                            checked={formData.preferences.task_generation_notifications}
                            onChange={(e) =>
                                handlePreferencesChange(
                                    "task_generation_notifications",
                                    e.target.checked
                                )
                            }
                        />
                        <span>New task assigned</span>
                    </label>

                    <label className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            className="checkbox checkbox-primary"
                            checked={formData.preferences.notify_prompt}
                            onChange={(e) =>
                                handlePreferencesChange("notify_prompt", e.target.checked)
                            }
                        />
                        <span>Reminder before maintenance</span>
                    </label>

                    {formData.preferences.notify_prompt && (
                        <div>
                            <label className="label text-sm font-semibold">
                                Prompt Period
                            </label>
                            <select
                                className="select select-bordered w-full"
                                value={formData.preferences.prompt_period || "one_day"}
                                onChange={(e) =>
                                    handlePreferencesChange("prompt_period", e.target.value)
                                }
                            >
                                <option value="one_day">One day before</option>
                                <option value="one_week">One week before</option>
                                <option value="two_weeks">Two weeks before</option>
                            </select>
                        </div>
                    )}

                    <label className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            className="checkbox checkbox-primary"
                            checked={formData.preferences.overdue_task_notifications}
                            onChange={(e) =>
                                handlePreferencesChange(
                                    "overdue_task_notifications",
                                    e.target.checked
                                )
                            }
                        />
                        <span>Task overdue alert</span>
                    </label>
                </div>

                <button
                    className="btn btn-primary btn-sm w-full mt-3"
                    disabled={savingPreferences}
                    onClick={handleSavePreferences}
                >
                    {savingPreferences ? (
                        <>
                            <span className="loading loading-spinner loading-sm"></span>
                            Saving...
                        </>
                    ) : (
                        "Update Preferences"
                    )}
                </button>
            </div>

            {/* Appearance */}
            <div className="bg-base-100 rounded-xl shadow-md p-4 space-y-3">
                <h3 className="text-lg font-semibold text-primary">Appearance</h3>
                <div className="space-y-2 text-sm">
                    <label className="flex items-center gap-3">
                        <input
                            type="radio"
                            name="theme"
                            className="radio radio-primary"
                            checked={formData.preferences.theme === "light"}
                            onChange={() => handlePreferencesChange("theme", "light")}
                        />
                        <span>Light Theme</span>
                    </label>
                    <label className="flex items-center gap-3">
                        <input
                            type="radio"
                            name="theme"
                            className="radio radio-primary"
                            checked={formData.preferences.theme === "dark"}
                            onChange={() => handlePreferencesChange("theme", "dark")}
                        />
                        <span>Dark Theme</span>
                    </label>
                </div>

                <button
                    className="btn btn-primary btn-sm w-full mt-3"
                    disabled={savingAppearance}
                    onClick={handleSaveAppearance}
                >
                    {savingAppearance ? (
                        <>
                            <span className="loading loading-spinner loading-sm"></span>
                            Saving...
                        </>
                    ) : (
                        "Apply Theme"
                    )}
                </button>
            </div>

            {/* Timezone */}
            <div className="bg-base-100 rounded-xl shadow-md p-4 space-y-3">
                <h3 className="text-lg font-semibold text-primary">Timezone</h3>
                <div>
                    <label className="label text-sm font-semibold">
                        Select Your Timezone
                    </label>
                    <select
                        className="select select-bordered w-full"
                        value={formData.timezone}
                        onChange={(e) => handleChange("timezone", e.target.value)}
                    >
                        {timezones.map((tz) => (
                            <option key={tz} value={tz}>
                                {tz}
                            </option>
                        ))}
                    </select>
                </div>

                <button
                    className="btn btn-primary btn-sm w-full mt-3"
                    disabled={savingTimezone}
                    onClick={handleSaveTimezone}
                >
                    {savingTimezone ? (
                        <>
                            <span className="loading loading-spinner loading-sm"></span>
                            Saving...
                        </>
                    ) : (
                        "Save Timezone"
                    )}
                </button>
            </div>
        </section>
    );
};

export default MobileSettings;
