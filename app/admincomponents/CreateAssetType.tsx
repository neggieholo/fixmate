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

interface AssetType {
  id: number;
  name: string;
  subcategory_id: number;
}

export default function AssetTypesPage() {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

  /* ---------------- Categories & Subcategories ---------------- */
  const [categories, setCategories] = useState<AssetCategory[]>([]);
  const [subcategories, setSubcategories] = useState<AssetSubcategory[]>([]);

  /* ---------------- Asset Types ---------------- */
  const [assetTypes, setAssetTypes] = useState<AssetType[]>([]);
  const [loadingAssetTypes, setLoadingAssetTypes] = useState(false);

  /* ---------------- Create ---------------- */
  const [selectedCategory, setSelectedCategory] = useState<number | "">("");
  const [selectedSubcategory, setSelectedSubcategory] = useState<number | "">("");
  const [newAssetType, setNewAssetType] = useState("");
  const [creating, setCreating] = useState(false);

  /* ---------------- Edit ---------------- */
  const [editId, setEditId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");

  /* ---------------- Delete ---------------- */
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  /* ---------------- View Filters ---------------- */
  const [viewCategory, setViewCategory] = useState<number | "">("");
  const [viewSubcategory, setViewSubcategory] = useState<number | "">("");

  /* ---------------- Fetch Categories & Subcategories ---------------- */
  useEffect(() => {
    fetch(`${BASE_URL}/api/asset_categories`, { credentials: "include" })
      .then(res => res.json())
      .then(data => setCategories(data.categories || []))
      .catch(() => toast.error("Failed to load categories"));

    fetch(`${BASE_URL}/api/asset_subcategories`, { credentials: "include" })
      .then(res => res.json())
      .then(data => setSubcategories(data))
      .catch(() => toast.error("Failed to load subcategories"));

    fetch(`${BASE_URL}/api/asset_types`, { credentials: "include" })
      .then(res => res.json())
      .then(data => setAssetTypes(data))
      .catch(() => toast.error("Failed to load asset types"))
      .finally(() => setLoadingAssetTypes(false));
  }, [BASE_URL]);

  /* ---------------- Filtered Subs ---------------- */
  const filteredSubsForCreation = useMemo(() => {
    if (!selectedCategory) return [];
    return subcategories.filter(s => s.category_id === selectedCategory);
  }, [subcategories, selectedCategory]);

  const filteredSubsForView = useMemo(() => {
    if (!viewCategory) return [];
    return subcategories.filter(s => s.category_id === viewCategory);
  }, [subcategories, viewCategory]);

  /* ---------------- Filtered Asset Types ---------------- */
  const filteredAssetTypes = useMemo(() => {
    if (!viewSubcategory) return [];
    return assetTypes.filter(a => a.subcategory_id === viewSubcategory);
  }, [assetTypes, viewSubcategory]);

  /* ---------------- Create Asset Type ---------------- */
  const handleCreateAssetType = async (e: FormEvent) => {
    e.preventDefault();
    if (!newAssetType.trim() || !selectedSubcategory) return;

    setCreating(true);
    try {
      const res = await fetch(`${BASE_URL}/api/asset_types`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          name: newAssetType.trim().toLowerCase(),
          subcategory_id: selectedSubcategory
        })
      });

    const data = await res.json();

    if (!res.ok) {
      // display backend error message
      throw new Error(data?.error || "Failed to create asset type");
    }

    setAssetTypes(prev => [...prev, data]);
    setNewAssetType("");
    toast.success("Asset type created");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: string | any) {
    toast.error(err.message || "Failed to create asset type");
  } finally {
    setCreating(false);
  }
  };


  /* ---------------- Edit Asset Type ---------------- */
  const handleSaveEdit = async (id: number) => {
    if (!editName.trim()) return;
    try {
      const res = await fetch(`${BASE_URL}/api/asset_types/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ name: editName.trim().toLowerCase() })
      });
      if (!res.ok) throw new Error();
      const updated = await res.json();
      setAssetTypes(prev => prev.map(a => (a.id === id ? updated : a)));
      setEditId(null);
      setEditName("");
      toast.success("Asset type updated");
    } catch {
      toast.error("Update failed");
    }
  };

  /* ---------------- Delete Asset Type ---------------- */
  const handleDelete = async () => {
    if (!deleteId) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`${BASE_URL}/api/asset_types/${deleteId}`, {
        method: "DELETE",
        credentials: "include"
      });
      if (!res.ok) throw new Error();
      setAssetTypes(prev => prev.filter(a => a.id !== deleteId));
      toast.success("Asset type deleted");
    } catch {
      toast.error("Delete failed");
    } finally {
      setIsDeleting(false);
      setIsModalOpen(false);
      setDeleteId(null);
    }
  };

  return (
    <div className="mx-auto p-4 flex flex-col gap-6">

      {/* ----------- Create Section ----------- */}
      <div className="card bg-base-100 shadow-xl border border-base-200">
        <div className="card-body">
          <h2 className="card-title text-3xl uppercase font-extrabold text-primary">
            Create Asset Type
          </h2>

          <form onSubmit={handleCreateAssetType} className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="form-control">
              <label className="label font-bold text-base-content/70">Category</label>
              <select
                className="select select-bordered w-full"
                value={selectedCategory}
                onChange={e => { setSelectedCategory(Number(e.target.value)); setSelectedSubcategory(""); }}
              >
                <option value="">Select Category</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>

            <div className="form-control">
              <label className="label font-bold text-base-content/70">Subcategory</label>
              <select
                className="select select-bordered w-full"
                value={selectedSubcategory}
                onChange={e => setSelectedSubcategory(Number(e.target.value))}
                disabled={!selectedCategory}
              >
                <option value="">Select Subcategory</option>
                {filteredSubsForCreation.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>

            <div className="form-control">
              <label className="label font-bold text-base-content/70">Asset Type Name</label>
              <input
                type="text"
                className="input input-bordered w-full"
                placeholder="e.g. Diesel Generator"
                value={newAssetType}
                onChange={e => setNewAssetType(e.target.value)}
                disabled={!selectedSubcategory}
              />
            </div>

            <div className="md:col-span-3 card-actions justify-end mt-2">
              <button
                className="btn btn-primary px-8"
                type="submit"
                disabled={!selectedSubcategory || creating}
              >
                {creating ? <span className="loading loading-spinner"></span> : "Add Asset Type"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* ----------- View Section ----------- */}
      <div className="card bg-base-100 shadow-xl border border-base-200 h-[60vh] overflow-hidden">
        <div className="card-body h-full flex flex-col">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 flex-none">
            <h2 className="text-xl font-extrabold uppercase tracking-tight">
              All Asset Types
            </h2>

            <div className="flex gap-2 w-full md:w-auto">
              <select
                className="select select-sm select-primary w-full md:w-64"
                value={viewCategory}
                onChange={e => { setViewCategory(Number(e.target.value)); setViewSubcategory(""); }}
              >
                <option value="">Filter by Category...</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name.toUpperCase()}</option>)}
              </select>

              <select
                className="select select-sm select-primary w-full md:w-64"
                value={viewSubcategory}
                onChange={e => setViewSubcategory(Number(e.target.value))}
                disabled={!viewCategory}
              >
                <option value="">Filter by Subcategory...</option>
                {filteredSubsForView.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
          </div>

          <div className="divider flex-none my-2"></div>

          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar py-2">
            {loadingAssetTypes ? (
              <div className="flex justify-center p-10">
                <span className="loading loading-spinner loading-lg text-primary"></span>
              </div>
            ) : !viewCategory ? (
              <div className="text-center py-10 bg-base-200/30 rounded-lg border-2 border-dashed border-base-300">
                <p className="text-base-content/50 italic">Please select a category above</p>
              </div>
            ) : !viewSubcategory ? (
              <div className="text-center py-10 bg-base-200/30 rounded-lg border-2 border-dashed border-base-300">
                <p className="text-base-content/50 italic">Please select a subcategory above</p>
              </div>
            ) : filteredAssetTypes.length === 0 ? (
              <div className="text-center py-10 bg-base-200/30 rounded-lg border-2 border-dashed border-base-300">
                <p className="text-base-content/50 italic">No asset types found</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-2">
                {filteredAssetTypes.map(a => (
                  <div
                    key={a.id}
                    className="flex justify-between items-center bg-base-200/50 p-3 rounded-lg border border-base-300 group hover:bg-base-200 transition-colors"
                  >
                    {editId === a.id ? (
                      <div className="flex gap-2 w-full">
                        <input
                          autoFocus
                          className="input input-sm input-bordered flex-1"
                          value={editName}
                          onChange={e => setEditName(e.target.value)}
                        />
                        <div className="flex gap-1">
                          <button onClick={() => handleSaveEdit(a.id)} className="btn btn-sm btn-success btn-square">
                            <Check size={18} />
                          </button>
                          <button onClick={() => setEditId(null)} className="btn btn-sm btn-ghost btn-square text-error">
                            <X size={18} />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <span className="font-semibold capitalize text-base-content">{a.name}</span>
                        <div className="flex gap-4">
                          <button onClick={() => { setEditId(a.id); setEditName(a.name); }} className="text-primary hover:scale-110 transition-transform">
                            <Edit size={18} />
                          </button>
                          <button onClick={() => { setDeleteId(a.id); setIsModalOpen(true); }} className="text-error hover:scale-110 transition-transform">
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

          <div className="flex-none pt-4 text-xs font-bold text-base-content/30 uppercase">
            Showing {filteredAssetTypes.length} asset types
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onConfirm={handleDelete}
        isLoading={isDeleting}
        buttonText="Delete"
        message="Are you sure you want to delete this asset type?"
      />
    </div>
  );
}
