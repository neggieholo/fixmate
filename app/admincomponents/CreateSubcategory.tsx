'use client';

import { useState, useEffect, FormEvent, useMemo } from "react";
import { toast } from "react-toastify";
import { Edit, Trash2, Check, X } from "lucide-react";
import ConfirmModal from "../utlis/ConfirmModal";

interface AssetCategory {
  id: number;
  name: string;
}

interface AssetSubcategory {
  id: number;
  name: string;
  category_id: number;
}

export default function AssetSubcategoriesPage() {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

  /* ---------------- Categories ---------------- */
  const [categories, setCategories] = useState<AssetCategory[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | "">(""); // For Creation
  const [viewCategoryId, setViewCategoryId] = useState<number | "">(""); // For Filtering the List

  /* ---------------- Subcategories ---------------- */
  const [subcategories, setSubcategories] = useState<AssetSubcategory[]>([]);
  const [subLoading, setSubLoading] = useState(false);

  /* ---------------- Create ---------------- */
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  /* ---------------- Edit ---------------- */
  const [editId, setEditId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");

  /* ---------------- Delete ---------------- */
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetch(`${BASE_URL}/api/asset_categories`, { credentials: "include" })
      .then(res => res.json())
      .then(data => setCategories(data.categories || []))
      .catch(() => toast.error("Failed to load categories"));
  }, [BASE_URL]);

  useEffect(() => {
    setSubLoading(true);
    fetch(`${BASE_URL}/api/asset_subcategories`, { credentials: "include" })
      .then(res => res.json())
      .then(data => setSubcategories(data))
      .catch(() => toast.error("Failed to load subcategories"))
      .finally(() => setSubLoading(false));
  }, [BASE_URL]);

  /* ---------------- Create Subcategory ---------------- */
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !selectedCategoryId) return;

    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/asset_subcategories`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          name: name.trim().toLowerCase(),
          category_id: selectedCategoryId
        })
      });

      if (!res.ok) throw new Error();
      const newSub = await res.json();
      setSubcategories(prev => [...prev, newSub]);      
      setName("");
      toast.success("Subcategory created");
    } catch {
      toast.error("Failed to create subcategory");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- Edit Subcategory ---------------- */
  const handleSaveEdit = async (id: number) => {
    if (!editName.trim()) return;

    try {
      const res = await fetch(`${BASE_URL}/api/asset_subcategories/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ name: editName.trim().toLowerCase() })
      });

      if (!res.ok) throw new Error();
      const updated = await res.json();

      setSubcategories(prev => prev.map(s => (s.id === id ? updated : s)));
      setEditId(null);
      setEditName("");
      toast.success("Subcategory updated");
    } catch {
      toast.error("Update failed");
    }
  };

  /* ---------------- Delete Subcategory ---------------- */
  const handleDelete = async () => {
    if (!deleteId) return;
    setIsDeleting(true);

    try {
      const res = await fetch(`${BASE_URL}/api/asset_subcategories/${deleteId}`, {
        method: "DELETE",
        credentials: "include"
      });

      if (!res.ok) throw new Error();
      setSubcategories(prev => prev.filter(s => s.id !== deleteId));
      toast.success("Subcategory deleted");
    } catch {
      toast.error("Delete failed");
    } finally {
      setIsDeleting(false);
      setIsModalOpen(false);
      setDeleteId(null);
    }
  };

  // Filter subs based on the "View" dropdown
  const filteredSubs = useMemo(() => {
    if (viewCategoryId === "") return [];
    return subcategories.filter(s => s.category_id === viewCategoryId);
  }, [subcategories, viewCategoryId]);

  return (
    <>
      <div className="mx-auto p-4 flex flex-col gap-6">

        {/* ----------- Create Section ----------- */}
        <div className="card bg-base-100 shadow-xl border border-base-200">
          <div className="card-body">
            <h2 className="card-title text-3xl uppercase font-extrabold text-primary">
              Create Subcategory
            </h2>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="form-control">
                <label className="label font-bold text-base-content/70">Parent Category</label>
                <select
                  className="select select-bordered w-full"
                  value={selectedCategoryId}
                  onChange={e => setSelectedCategoryId(Number(e.target.value))}
                >
                  <option value="">Select Asset Category</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-control">
                <label className="label font-bold text-base-content/70">Subcategory Name</label>
                <input
                  type="text"
                  className="input input-bordered w-full"
                  placeholder="e.g. Generators"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  disabled={!selectedCategoryId}
                />
              </div>

              <div className="md:col-span-2 card-actions justify-end mt-2">
                <button
                  className="btn btn-primary px-8"
                  type="submit"
                  disabled={!selectedCategoryId || loading}
                >
                  {loading ? <span className="loading loading-spinner"></span> : "Add Subcategory"}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* ----------- List Section ----------- */}
        {/* ----------- List Section ----------- */}
        <div className="card bg-base-100 shadow-xl border border-base-200 h-[60vh] overflow-hidden">
            <div className="card-body h-full flex flex-col"> {/* Ensure card-body takes full height */}                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 flex-none">
                    <h2 className="text-xl font-extrabold uppercase tracking-tight">
                        All Asset Subcategories
                    </h2>
                    
                    <select 
                        className="select select-sm select-primary w-full md:w-64"
                        value={viewCategoryId}
                        onChange={(e) => setViewCategoryId(e.target.value === "" ? "" : Number(e.target.value))}
                    >
                        <option value="">Filter by Category...</option>
                        {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name.toUpperCase()}</option>
                        ))}
                    </select>
                </div>

                <div className="divider flex-none my-2"></div>

                {/* This is the scrolling container */}
                <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar py-2"> 
                {subLoading ? (
                    <div className="flex justify-center p-10">
                    <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                ) : viewCategoryId === "" ? (
                    <div className="text-center py-10 bg-base-200/30 rounded-lg border-2 border-dashed border-base-300">
                    <p className="text-base-content/50 italic">Please select a category above</p>
                    </div>
                ) : filteredSubs.length === 0 ? (
                    <div className="text-center py-10 bg-base-200/30 rounded-lg border-2 border-dashed border-base-300">
                    <p className="text-base-content/50 italic">No subcategories found</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-2">
                    {filteredSubs.map(sub => (
                        <div
                        key={sub.id}
                        className="flex justify-between items-center bg-base-200/50 p-3 rounded-lg border border-base-300 group hover:bg-base-200 transition-colors"
                        >
                        {editId === sub.id ? (
                            <div className="flex gap-2 w-full">
                            <input
                                autoFocus
                                className="input input-sm input-bordered flex-1"
                                value={editName}
                                onChange={e => setEditName(e.target.value)}
                            />
                            <div className="flex gap-1">
                                <button onClick={() => handleSaveEdit(sub.id)} className="btn btn-sm btn-success btn-square">
                                <Check size={18} />
                                </button>
                                <button onClick={() => setEditId(null)} className="btn btn-sm btn-ghost btn-square text-error">
                                <X size={18} />
                                </button>
                            </div>
                            </div>
                        ) : (
                            <>
                            <span className="font-semibold capitalize text-base-content">{sub.name}</span>
                            <div className="flex gap-4">
                                <button
                                onClick={() => { setEditId(sub.id); setEditName(sub.name); }}
                                className="text-primary hover:scale-110 transition-transform"
                                >
                                <Edit size={18} />
                                </button>
                                <button
                                onClick={() => { setDeleteId(sub.id); setIsModalOpen(true); }}
                                className="text-error hover:scale-110 transition-transform"
                                >
                                <Trash2 size={18} />
                                </button>
                            </div>
                            </>
                        )}
                        </div>
                    ))}
                    </div>
                )}
                </div>
                
                {/* flex-none ensures the footer doesn't shrink or grow */}
                <div className="flex-none pt-4 text-xs font-bold text-base-content/30 uppercase">
                Showing {filteredSubs.length} subcategories
                </div>
            </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onConfirm={handleDelete}
        isLoading={isDeleting}
        buttonText="Delete"
        message="Are you sure you want to delete this subcategory?"
      />
    </>
  );
}