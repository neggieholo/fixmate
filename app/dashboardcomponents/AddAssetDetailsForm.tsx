/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useRef, useState, useEffect } from "react";
import { toast } from "react-toastify";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Category {
  id?: number;
  name: string;
}

interface Subcategory {
  id?: number;
  name: string;
}

interface AssetType {
  id?: number;
  name: string;
}

interface AddAssetFormProps {
  category: Category;
  subcategory: Subcategory;
  assetType: AssetType;
  onBack: () => void;
}

const AddAssetDetailsForm: React.FC<AddAssetFormProps> = ({category, subcategory, assetType, onBack}) => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  // const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    category,
    subcategory,
    assetType,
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

  // Keep props in sync if they change
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      category,
      subcategory,
      assetType,
    }));
  }, [category, subcategory, assetType]);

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
      e.target.value = "";
      return;
    }
    setPhoto(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formDataToSend = new FormData();

      // Handle category, subcategory, and asset type: send id if exists, else name
      if (formData.category.id) formDataToSend.append("category_name", formData.category.name);
      if (formData.subcategory.id) formDataToSend.append("subcategory_id", formData.subcategory.id.toString());

      if (formData.assetType.id) formDataToSend.append("asset_type_id", formData.assetType.id.toString());
      else formDataToSend.append("asset_type_name", formData.assetType.name);

      // Append remaining fields
      Object.entries(formData).forEach(([key, value]) => {
        if (!["category", "subcategory", "assetType"].includes(key)) {
          formDataToSend.append(key, value as any);
        }
      });

      if (photo) formDataToSend.append("photo", photo);

      const res = await fetch(`${baseUrl}/api/assets/save`, {
        method: "POST",
        credentials: "include",
        body: formDataToSend,
      });

      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

      toast.success("Asset added successfully!");
      
      // Reset form fields except preselected category/subcategory/assetType
      setFormData((prev) => ({
        ...prev,
        name: "",
        manufacturer: "",
        model: "",
        serial_number: "",
        location: "",
        purchase_date: "",
        warranty_expiry: "",
        status: "active",
        notes: "",
      }));
      setPhoto(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      // router.push('/home/assets');
    } catch (err) {
      console.error(err);
      toast.error("Failed to add asset. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex-1 container mx-auto p-2">
      <h2 className='text-start text-3xl font-extrabold text-primary uppercase tracking-tight mb-12 mt-10'>Complete Asset Details</h2>
      <nav className="navbar flex justify-end bg-none px-6">
        <div>
          <button className="btn btn-sm btn-ghost" onClick={onBack}>
            ← Back to Asset Type Select
          </button>
        </div>
      </nav>

      <form
        onSubmit={handleSubmit}
        className="bg-base-200 rounded-xl shadow-lg p-6 grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {/* Preselected Category, Subcategory, AssetType */}
        <div>
          <label className="label">
            <span className="label-text">Category</span>
          </label>
          <input
            type="text"
            className="input input-bordered w-full"
            value={formData.category?.name || ""}
            disabled
          />
        </div>

        <div>
          <label className="label">
            <span className="label-text">Subcategory</span>
          </label>
          <input
            type="text"
            className="input input-bordered w-full"
            value={formData.subcategory?.name || ""}
            disabled
          />
        </div>

        <div className="col-span-2">
          <label className="label">
            <span className="label-text">Asset Type/Name</span>
          </label>
          <input
            type="text"
            className="input input-bordered w-full"
            value={formData.assetType?.name || ""}
            disabled
          />
        </div>

        {/* Remaining form fields */}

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
          />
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

export default AddAssetDetailsForm;
