"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Asset } from "@/app/utlis/interfaces";
import { useRouter } from "next/navigation";
import ConfirmModal from "../utlis/ConfirmModal";
import { toast } from "react-toastify";

interface Props {
    asset: Asset;
}

const ViewAssetPage: React.FC<Props> = ({ asset }) => {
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
            <h2 className="text-3xl font-bold text-primary text-center mb-4">
                Asset Details
            </h2>

            <nav className="navbar flex justify-end bg-none px-6">
                <div>
                    <Link href="/home/allassets" className="btn btn-sm btn-ghost">
                        ← Assets
                    </Link>
                </div>
            </nav>

            {/* Image */}
            {asset.photo_url && (
                <div className="flex justify-center">
                    <img
                        src={asset.photo_url}
                        alt={asset.name}
                        className="rounded-lg shadow-md w-64 h-64 object-cover"
                    />
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 capitalize">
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

            {asset.notes && (
                <div>
                    <h3 className="font-semibold text-lg">Notes</h3>
                    <p className="bg-base-100 p-3 rounded-lg shadow-sm capitalize">
                        {asset.notes}
                    </p>
                </div>
            )}

            <div className="flex justify-between mt-8">
                <Link
                    href={`/home/assetupdate/${asset.id}`}
                    className="btn btn-primary"
                >
                    ✏️ Edit
                </Link>
                <button
                    className="btn btn-primary"
                    onClick={() => setIsModalOpen(true)}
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
                    </svg> Delete
                </button>
            </div>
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
    <div className="bg-base-100 p-3 rounded-lg shadow-sm">
        <span className="font-semibold text-sm text-gray-500">{label}</span>
        <span className="block text-lg">{value || "—"}</span>
    </div>
);

export default ViewAssetPage;
