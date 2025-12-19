'use client';

import React, { useRef, useState } from "react";
import { User } from "../utlis/interfaces";
import { FiUser } from "react-icons/fi";
import { timezones } from "../utlis/TimesZones";
import { UserFormData } from "../utlis/interfaces";
import { useUser } from "../utlis/UserContext";
import { toast } from "react-toastify";
import { saveProfile, savePreferences, saveAppearance, saveTimezone } from "../utlis/SettingsFunctions";



interface SettingsProps {
  user: User;
}

const Settings: React.FC<SettingsProps> = ({ user }) => {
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
      theme: user.preferences?.theme ?? "system",
    }, 
    timezone: user.timezone || "UTC+01:00",
  });


  const handleChange = (field: keyof UserFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handlePreferencesChange = (field: keyof UserFormData['preferences'], value: any) => {
    setFormData((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, [field]: value },
    }));
  };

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
    <>
      {/* Profile Info */}
      <div className="bg-base-100 rounded-xl shadow-lg p-6 flex flex-col gap-4">
        <h3 className="text-lg font-bold text-primary mb-3">Profile Information</h3>

        <div className="flex justify-start items-center gap-4 w-full mr-5 ml-10">
          <div className="w-fit flex justify-start">
            {formData.photoUrl ? (
              <img
                src={formData.photoUrl}
                alt="Profile"
                className="h-60 w-60 rounded-full object-cover"
              />
            ) : (
              <div className="h-60 w-60 rounded-full bg-primary/20 flex items-center justify-center text-primary text-6xl">
                <FiUser />
              </div>
            )}
          </div>         

          <div className="w-1/3 flex flex-col gap-3 ml-14">
            <label className="label text-sm font-semibold">Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className="input input-bordered w-full"
            />

            <label className="label text-sm font-semibold">Profile Photo</label>
            <input
              ref={photoInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => handleChange("photo", e.target.files?.[0] || null)}
              className="file-input file-input-bordered w-full"
            />

            {user.provider === "local" && (
              <div className="mt-2">
                {!showPasswordFields ? (
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => setShowPasswordFields(true)}
                  >
                    Change Password
                  </button>
                ) : (
                  <div className="flex flex-col gap-2">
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
        <div className="flex justify-end mr-10">
          <button className="btn btn-primary mt-4 w-fit mx-2 shadow" disabled={savingProfile} onClick={handleSaveProfile}>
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
      </div>

      {/* Notification Preferences */}
      <div className="bg-base-100 rounded-xl shadow-lg p-6 mt-6">
        <h3 className="text-lg font-bold text-primary mb-3">Notification Preferences</h3>

        <div className="space-y-3 ml-10">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              className="checkbox checkbox-primary"
              checked={formData.preferences.task_generation_notifications}
              onChange={(e) => handlePreferencesChange("task_generation_notifications", e.target.checked)}
            />
            <span>Notify me when a new task is assigned</span>
          </label>



          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              className="checkbox checkbox-primary"
              checked={formData.preferences.notify_prompt}
              onChange={(e) => handlePreferencesChange("notify_prompt", e.target.checked)}
            />
            <span>Remind me before scheduled maintenance task</span>
          </label>
          {formData.preferences.notify_prompt && (
            <div className="mt-2 w-40">
              <label className="label text-sm font-semibold">Prompt Period</label>
              <select
                className="select select-bordered w-full"
                value={formData.preferences.prompt_period || "one_day"}
                onChange={(e) => handlePreferencesChange("prompt_period", e.target.value)}
              >
                <option value="one_day">One day before</option>
                <option value="one_week">One week before</option>
                <option value="two_weeks">Two weeks before</option>
              </select>
            </div>
          )}

          <label className="flex items-center gap-3">
            <input type="checkbox" className="checkbox checkbox-primary" />
            <span>Notify when a task is overdue</span>
          </label>
        </div>

        <div className="flex justify-end mr-10">
          <button className="btn btn-primary mt-4" disabled={savingPreferences} onClick={handleSavePreferences}>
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
      </div>

      {/* Appearance (same as before) */}
      <div className="bg-base-100 rounded-xl shadow-lg p-6 mt-6">
        <h3 className="text-lg font-bold text-primary mb-3">Appearance</h3>
        <div className="flex items-center justify-between flex-wrap gap-3 mb-3">
          <div className="flex items-center gap-3 ml-10">
            <input
              type="radio"
              name="theme"
              className="radio radio-primary"
              checked={formData.preferences.theme === "light"}
              onChange={() => handlePreferencesChange("theme", "light")}
            />
            <span>Light Theme</span>
          </div>
          <div className="flex items-center gap-3 mr-10">
            <input
              type="radio"
              name="theme"
              className="radio radio-primary"
              checked={formData.preferences.theme === "dark"}
              onChange={() => handlePreferencesChange("theme", "dark")}
            />
            <span>Dark Theme</span>
          </div>
        </div>
        <div className="flex justify-end mr-10">
          <button className="btn btn-primary mt-4" disabled={savingAppearance} onClick={handleSaveAppearance}>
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
      </div>

      {/* Timezone Selection */}
      <div className="bg-base-100 rounded-xl shadow-lg p-6 mt-6">
        <h3 className="text-lg font-bold text-primary mb-3">Timezone</h3>

        <div className="w-60 ml-10">
          <label className="label text-sm font-semibold">Select Your Timezone</label>
          <select
            className="select select-bordered w-full"
            value={formData.timezone}
            onChange={(e) => handleChange("timezone", e.target.value)}
          >
            {timezones.map((tz) => (
              <option key={tz} value={tz}>{tz}</option>
            ))}
          </select>
        </div>

        <div className="flex justify-end mr-10 mt-4">
          <button className="btn btn-primary shadow" disabled={savingTimezone} onClick={handleSaveTimezone}>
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
      </div>

    </>
  );
};

export default Settings;
