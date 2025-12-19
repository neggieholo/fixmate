"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import assetsCategories from "../utlis/AssetsCategory";

const AddAssetForm: React.FC = () => {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL; 

    const [formData, setFormData] = useState({
        name: "",
        category: "",
        manufacturer: "",
        model: "",
        serial_number: "",
        location: "",
        purchase_date: "",
        warranty_expiry: "",
        status: "active",
        notes: "",
    });

    const [photo, setPhoto] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // handle input changes
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        if (file && file.size > 5 * 1024 * 1024) {
            toast.error("File size must be less than 5 MB");
            e.target.value = ""; // Clear the file input
            return;
        }
        setPhoto(file);
    };

    // handle submit
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // create FormData to send file + fields
            const formDataToSend = new FormData();
            Object.entries(formData).forEach(([key, value]) =>
                formDataToSend.append(key, value)
            );
            if (photo) {
                formDataToSend.append("photo", photo); // "photo" should match your backend field
            }

            const res = await fetch(`${baseUrl}/api/assets/save`, {
                method: "POST",
                credentials: "include", // if using sessions
                body: formDataToSend, // no need for Content-Type, browser sets it automatically
            });

            if (!res.ok) {
                throw new Error(`HTTP error! status: ${res.status}`);
            }

            toast.success("Asset added successfully!");
            setFormData({
                name: "",
                category: "",
                manufacturer: "",
                model: "",
                serial_number: "",
                location: "",
                purchase_date: "",
                warranty_expiry: "",
                status: "active",
                notes: "",
            });
            setPhoto(null);
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
        } catch (err) {
            console.error(err);
            toast.error("Failed to add asset. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="flex-1 container mx-auto p-6">
            <h2 className="text-3xl font-bold text-primary mb-6">Add New Asset</h2>

            <nav className="navbar flex justify-end bg-none px-6">
                <div>
                    <Link href="/home/assets" className="btn btn-sm btn-ghost">
                        ← Back to Assets
                    </Link>
                </div>
            </nav>

            <form
                onSubmit={handleSubmit}
                className="bg-base-200 rounded-xl shadow-lg p-6 grid grid-cols-1 md:grid-cols-2 gap-4"
            >
                {/* Basic Info */}
                <div>
                    <label className="label">
                        <span className="label-text">Name</span>
                    </label>
                    <input
                        type="text"
                        className="input input-bordered w-full"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label className="label">
                        <span className="label-text">Category</span>
                    </label>
                    <select
                        className="select select-bordered w-full"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                    >
                        <option value="">-- Select Category --</option>
                        {assetsCategories.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="label">
                        <span className="label-text">Manufacturer</span>
                    </label>
                    <input
                        type="text"
                        className="input input-bordered w-full"
                        name="manufacturer"
                        value={formData.manufacturer}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label className="label">
                        <span className="label-text">Model</span>
                    </label>
                    <input
                        type="text"
                        className="input input-bordered w-full"
                        name="model"
                        value={formData.model}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label className="label">
                        <span className="label-text">Serial Number</span>
                    </label>
                    <input
                        type="text"
                        className="input input-bordered w-full"
                        name="serial_number"
                        value={formData.serial_number}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label className="label">
                        <span className="label-text">Location</span>
                    </label>
                    <input
                        type="text"
                        className="input input-bordered w-full"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label className="label">
                        <span className="label-text">Purchase Date</span>
                    </label>
                    <input
                        type="date"
                        className="input input-bordered w-full"
                        name="purchase_date"
                        value={formData.purchase_date}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label className="label">
                        <span className="label-text">Warranty Expiry</span>
                    </label>
                    <input
                        type="date"
                        className="input input-bordered w-full"
                        name="warranty_expiry"
                        value={formData.warranty_expiry}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label className="label">
                        <span className="label-text">Status</span>
                    </label>
                    <select
                        className="select select-bordered w-full"
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                    >
                        <option value="active">Active</option>
                        <option value="maintenance_due">Maintenance Due</option>
                        <option value="inactive">Inactive</option>
                    </select>
                </div>

                <div>
                    <label className="label">
                        <span className="label-text">Photo</span>
                    </label>
                    <input
                        type="file"
                        accept="image/*"
                        ref={fileInputRef}
                        className="file-input file-input-bordered w-full"
                        onChange={handlePhotoChange}
                    />
                </div>

                <div className="form-control w-full md:col-span-2">
                    <label className="label">
                        <span className="label-text">Notes</span>
                    </label>
                    <textarea
                        className="textarea textarea-bordered w-full"
                        name="notes"
                        rows={4}
                        value={formData.notes}
                        onChange={handleChange}
                    ></textarea>
                </div>

                <div className="md:col-span-2 flex justify-end">
                    <button
                        type="submit"
                        className={`btn btn-primary ${isSubmitting ? "loading" : ""}`}
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Saving..." : "Save Asset"}
                    </button>
                </div>
            </form>
        </main>
    );
};

export default AddAssetForm;
