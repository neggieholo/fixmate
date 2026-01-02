"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Asset } from "@/app/utlis/interfaces";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import ConfirmModal from "@/app/utlis/ConfirmModal";


interface Props {
    asset: Asset;
}

const ViewAssetMobile: React.FC<Props> = ({ asset }) => {
    const [isDeleting, setIsDeleting] = useState(false);
    const router = useRouter();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleDelete = async () => {
            try {
                setIsDeleting(true);
                const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
                const res = await fetch(`${baseUrl}/api/assets/${asset.id}`, {
                    method: "DELETE",
                    credentials: "include",
                });

                if (!res.ok) {
                    const data = await res.json();
                    toast.error(data.error || "Failed to delete asset");
                    setIsDeleting(false);
                    return;
                }

                toast.success("✅ Asset deleted successfully!");
                router.push("/home/allassets");
            } catch (err) {
                console.error("❌ Error deleting asset:", err);
                toast.error("An error occurred while deleting the asset.");
            } finally {
                setIsDeleting(false);
                setIsModalOpen(false);
            }
        };
    return (
        <>
            <section className="flex flex-col h-screen bg-base-200 pt-20 overflow-y-auto">
                <div className="w-full max-w-md mx-auto bg-base-100 rounded-2xl shadow-lg p-6 space-y-4">
                    <h2 className="text-2xl font-bold text-primary text-center">
                        Asset Details
                    </h2>

                    {/* Image */}
                    {asset.photo_url && (
                        <div className="flex justify-center">
                            <img
                                src={asset.photo_url}
                                alt={asset.name}
                                className="rounded-xl shadow-md w-64 h-64 object-cover"
                            />
                        </div>
                    )}

                    {/* Fields */}
                    <div className="space-y-3 capitalize">
                        <Field label="Name" value={asset.name} />
                        <Field label="Category" value={asset.category} />
                        <Field label="Subcategory" value={asset.subcategory} />
                        <Field label="Manufacturer" value={asset.manufacturer} />
                        <Field label="Model" value={asset.model} />
                        <Field label="Serial Number" value={asset.serial_number} />
                        <Field label="Location" value={asset.location} />
                        <Field
                            label="Purchase Date"
                            value={asset.purchase_date?.slice(0, 10)}
                        />
                        <Field
                            label="Warranty Expiry"
                            value={asset.warranty_expiry?.slice(0, 10)}
                        />
                        <Field label="Status" value={asset.status} />
                    </div>

                    {/* Notes */}
                    {asset.notes && (
                        <div>
                            <label className="label">
                                <span className="label-text font-semibold text-base">
                                    Notes
                                </span>
                            </label>
                            <div className="textarea textarea-bordered w-full p-3 bg-base-100 min-h-[100px] capitalize">
                                {asset.notes}
                            </div>
                        </div>
                    )}

                    {/* Edit Button */}
                    <div className="pt-2 flex flex-col gap-2">
                        {/* Edit Button */}
                        <Link
                            href={`/home/assetupdate/${asset.id}`}
                            className="btn btn-primary w-full flex items-center justify-center gap-2"
                        >
                            ✏️ Edit
                        </Link>

                        {/* Delete Button */}
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="btn btn-error w-full flex items-center justify-center gap-2"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                className="w-5 h-5"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                            Delete
                        </button>
                    </div>
                </div>

                {/* Footer Link */}
                <div className="text-center pb-4 mt-5">
                    <Link
                        href="/home/allassets"
                        className="link link-primary text-sm font-semibold"
                    >
                        ← Back to Assets
                    </Link>
                </div>
            </section>
            <ConfirmModal
                message={`Are you sure you want to delete "${asset.name}"? This action cannot be undone.`}
                onConfirm={handleDelete}
                onCancel={() => setIsModalOpen(false)}
                isOpen={isModalOpen}
                buttonText="Delete"
                isLoading={isDeleting}
            />
        </>
    );
};

const Field = ({ label, value }: { label: string; value?: string }) => (
    <div>
        <label className="label">
            <span className="label-text font-semibold">{label}</span>
        </label>
        <input
            type="text"
            readOnly
            value={value || "—"}
            className="input input-bordered w-full bg-base-200 text-base"
        />
    </div>
);

export default ViewAssetMobile;
