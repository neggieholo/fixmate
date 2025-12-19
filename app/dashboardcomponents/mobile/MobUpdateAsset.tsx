"use client";

import React, { useEffect, useState, useRef, useMemo } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import assetsCategories from "@/app/utlis/AssetsCategory";
import { Asset } from "@/app/utlis/interfaces";
import Link from "next/link";

interface Props {
    asset: Asset;
}

const MobUpdateAssetPage: React.FC<Props> = ({ asset }) => {
    const router = useRouter();
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    const originalData = useMemo(
            () => ({
                name: asset.name || "",
                category: asset.category || "",
                manufacturer: asset.manufacturer || "",
                model: asset.model || "",
                serial_number: asset.serial_number || "",
                location: asset.location || "",
                purchase_date: asset.purchase_date?.slice(0, 10) || "",
                warranty_expiry: asset.warranty_expiry?.slice(0, 10) || "",
                status: asset.status || "active",
                notes: asset.notes || "",
            }),
            [asset]
        );
    
    const [formData, setFormData] = useState(originalData);
    const [photo, setPhoto] = useState<File | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        // console.log('formData', formData);
    };

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        if (file && file.size > 5 * 1024 * 1024) {
            toast.error("File size must be less than 5 MB");
            e.target.value = "";
            return;
        }
        setPhoto(file);
    };

    
    const handleCancel = () => {
        setFormData(originalData);
        setPhoto(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
        toast.info("Form reset to original values");
    };

    // Detect whether form data differs from original
    const hasChanges = useMemo(() => {
        const formChanged = Object.keys(originalData).some((key) => {
            const a = formData[key as keyof typeof formData];
            const b = originalData[key as keyof typeof originalData];

            return (typeof a === "string" ? a.trim() : a) !==
                (typeof b === "string" ? b.trim() : b);
        });

        return formChanged || photo !== null;
    }, [formData, photo, originalData]);



    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!hasChanges) {
            toast.info("No changes made");
            return;
        }

        setIsSubmitting(true);
        try {
            const payload = new FormData();
            Object.entries(formData).forEach(([k, v]) => payload.append(k, v));
            if (photo) payload.append("photo", photo);

            const res = await fetch(`${baseUrl}/api/assets/update/${asset.id}`, {
                method: "PUT",
                credentials: "include",
                body: payload,
            });

            if (!res.ok) throw new Error("Failed to update asset");

            toast.success("Asset updated successfully!");
            router.push(`/home/viewasset/${asset.id}`);
        } catch (err) {
            console.error(err);
            toast.error("Failed to update asset");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="flex flex-col h-screen bg-base-200 pt-20">
            <div className="w-full max-w-md bg-base-100 rounded-2xl shadow-lg p-6 space-y-4">
                <h2 className="text-2xl font-bold text-primary text-center">Update Asset</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Name */}
                        <div>
                            <label className="label"><span className="label-text">Name</span></label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="input input-bordered w-full"
                                required
                            />
                        </div>

                        {/* Category */}
                        <div>
                            <label className="label"><span className="label-text">Category</span></label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="select select-bordered w-full"
                            >
                                {assetsCategories.map((cat, i) => (
                                    <option key={i} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>

                        {/* Manufacturer */}
                        <div>
                            <label className="label"><span className="label-text">Manufacturer</span></label>
                            <input
                                type="text"
                                name="manufacturer"
                                value={formData.manufacturer}
                                onChange={handleChange}
                                className="input input-bordered w-full"
                            />
                        </div>

                        {/* Model */}
                        <div>
                            <label className="label"><span className="label-text">Model</span></label>
                            <input
                                type="text"
                                name="model"
                                value={formData.model}
                                onChange={handleChange}
                                className="input input-bordered w-full"
                            />
                        </div>

                        {/* Serial Number */}
                        <div>
                            <label className="label"><span className="label-text">Serial Number</span></label>
                            <input
                                type="text"
                                name="serial_number"
                                value={formData.serial_number}
                                onChange={handleChange}
                                className="input input-bordered w-full"
                            />
                        </div>

                        {/* Location */}
                        <div>
                            <label className="label"><span className="label-text">Location</span></label>
                            <input
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                className="input input-bordered w-full"
                            />
                        </div>

                        {/* Dates */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="label"><span className="label-text">Purchase Date</span></label>
                                <input
                                    type="date"
                                    name="purchase_date"
                                    value={formData.purchase_date}
                                    onChange={handleChange}
                                    className="input input-bordered w-full"
                                />
                            </div>
                            <div>
                                <label className="label"><span className="label-text">Warranty Expiry</span></label>
                                <input
                                    type="date"
                                    name="warranty_expiry"
                                    value={formData.warranty_expiry}
                                    onChange={handleChange}
                                    className="input input-bordered w-full"
                                />
                            </div>
                        </div>

                        {/* Status */}
                        <div>
                            <label className="label"><span className="label-text">Status</span></label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="select select-bordered w-full"
                            >
                                <option value="active">Active</option>
                                <option value="maintenance_due">Maintenance Due</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>

                        {/* Photo */}
                        <div>
                            <label className="label"><span className="label-text">Photo</span></label>
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handlePhotoChange}
                                className="file-input file-input-bordered w-full"
                            />
                        </div>

                        {/* Notes */}
                        <div>
                            <label className="label"><span className="label-text">Notes</span></label>
                            <textarea
                                name="notes"
                                value={formData.notes}
                                onChange={handleChange}
                                className="textarea textarea-bordered w-full"
                                rows={4}
                            />
                        </div>

                        {/* Buttons */}
                        <div className="flex justify-between pt-2">
                            <button
                                type="button"
                                className="btn btn-secondary w-[48%]"
                                disabled={isSubmitting || !hasChanges}
                                onClick={handleCancel}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className={`btn btn-primary w-[48%] ${isSubmitting ? "loading" : ""}`}
                                disabled={isSubmitting || !hasChanges}
                            >
                                {isSubmitting ? "Updating..." : "Update"}
                            </button>
                        </div>
                    </form>
            </div>
            {/* Footer link */}
            <div className="text-center pb-4">
                <Link
                    href={`/home/viewasset/${asset.id}`}
                    className="link link-primary text-sm font-semibold"
                >
                    ← Asset
                </Link>
            </div>
        </section>
            );
};

export default MobUpdateAssetPage;
