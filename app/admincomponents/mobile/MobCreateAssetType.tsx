'use client';

import { useState, useEffect, FormEvent, useMemo } from "react";
import { toast } from "react-toastify";
import { Edit, Trash2, Check, X, Filter } from "lucide-react";
import ConfirmModal from "@/app/utlis/ConfirmModal";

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

export default function AssetTypesPageMobile() {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

  const [categories, setCategories] = useState<AssetCategory[]>([]);
  const [subcategories, setSubcategories] = useState<AssetSubcategory[]>([]);
  const [assetTypes, setAssetTypes] = useState<AssetType[]>([]);
  const [loadingAssetTypes, setLoadingAssetTypes] = useState(true);

  const [selectedCategory, setSelectedCategory] = useState<number | "">("");
  const [selectedSubcategory, setSelectedSubcategory] = useState<number | "">("");
  const [newAssetType, setNewAssetType] = useState("");
  const [creating, setCreating] = useState(false);

  const [editId, setEditId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");

  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [viewCategory, setViewCategory] = useState<number | "">("");
  const [viewSubcategory, setViewSubcategory] = useState<number | "">("");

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

  const filteredSubsForCreation = useMemo(() => 
    subcategories.filter(s => s.category_id === selectedCategory), 
  [subcategories, selectedCategory]);

  const filteredSubsForView = useMemo(() => 
    subcategories.filter(s => s.category_id === viewCategory), 
  [subcategories, viewCategory]);

  const filteredAssetTypes = useMemo(() => 
    assetTypes.filter(a => a.subcategory_id === viewSubcategory), 
  [assetTypes, viewSubcategory]);

  const handleCreateAssetType = async (e: FormEvent) => {
    e.preventDefault();
    if (!newAssetType.trim() || !selectedSubcategory) return;
    setCreating(true);
    try {
      const res = await fetch(`${BASE_URL}/api/asset_types`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ name: newAssetType.trim().toLowerCase(), subcategory_id: selectedSubcategory })
      });
      if (!res.ok) throw new Error();
      const created = await res.json();
      setAssetTypes(prev => [...prev, created]);
      setNewAssetType("");
      toast.success("Created!");
    } catch {
      toast.error("Error creating type");
    } finally {
      setCreating(false);
    }
  };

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
      toast.success("Updated");
    } catch {
      toast.error("Update failed");
    }
  };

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
      toast.success("Deleted");
    } catch {
      toast.error("Delete failed");
    } finally {
      setIsDeleting(false);
      setIsModalOpen(false);
      setDeleteId(null);
    }
  };

  return (
    <div className="flex flex-col w-full max-w-md mx-auto mt-20">

      <main className="flex-1 overflow-y-auto p-3 flex flex-col gap-4 w">
        
        {/* Creation Section - Collapsible to save space */}
        <section className="bg-base-100 shadow-md border border-base-300 rounded-xl">
          <div className="font-bold text-lg flex items-center gap-2 text-primary mx-4 mt-4">
            <p className="text-lg font-bold">ADD NEW ASSET TYPE</p>
          </div>
          <div className="p-4">
            <form onSubmit={handleCreateAssetType} className="flex flex-col gap-3 pt-2">
              <select
                className="select select-bordered select-sm w-full"
                value={selectedCategory}
                onChange={e => { setSelectedCategory(Number(e.target.value)); setSelectedSubcategory(""); }}
              >
                <option value="">1. Select Category</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>

              <select
                className="select select-bordered select-sm w-full"
                value={selectedSubcategory}
                onChange={e => setSelectedSubcategory(Number(e.target.value))}
                disabled={!selectedCategory}
              >
                <option value="">2. Select Subcategory</option>
                {filteredSubsForCreation.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>

              <input
                type="text"
                className="input input-bordered input-sm w-full"
                placeholder="3. Asset Type Name"
                value={newAssetType}
                onChange={e => setNewAssetType(e.target.value)}
                disabled={!selectedSubcategory}
              />

              <button
                className="btn btn-primary btn-sm w-full"
                type="submit"
                disabled={!selectedSubcategory || creating}
              >
                {creating ? "Saving..." : "Create Type"}
              </button>
            </form>
          </div>
        </section>

        {/* View Section */}
        <section className="flex-1 flex flex-col bg-base-100 rounded-xl shadow-sm border border-base-300 overflow-hidden min-h-0">
          <div className="p-3 flex flex-col gap-2 border-b border-base-200 bg-base-50/50">
            <h2 className=" text-lg font-bold mb-3">
              Asset types list
            </h2>
            <div className="flex items-center gap-2 text-[10px] font-black text-base-content/40 uppercase">
              <Filter size={12} /> Filter Selection
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <select
                className="select select-xs select-primary select-bordered"
                value={viewCategory}
                onChange={e => { setViewCategory(Number(e.target.value)); setViewSubcategory(""); }}
              >
                <option value="">Category</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>

              <select
                className="select select-xs select-primary select-bordered"
                value={viewSubcategory}
                onChange={e => setViewSubcategory(Number(e.target.value))}
                disabled={!viewCategory}
              >
                <option value="">Subcategory</option>
                {filteredSubsForView.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
          </div>

          {/* Scrollable List Area */}
          <div className="flex-1 overflow-y-auto p-2">
            {loadingAssetTypes ? (
              <div className="flex justify-center p-10"><span className="loading loading-spinner text-primary"></span></div>
            ) : !viewSubcategory ? (
              <div className="text-center py-12 opacity-30 italic text-xs">Select Category & Subcategory</div>
            ) : filteredAssetTypes.length === 0 ? (
              <div className="text-center py-12 opacity-30 italic text-xs">No types found</div>
            ) : (
              <div className="flex flex-col gap-2">
                {filteredAssetTypes.map(a => (
                  <div key={a.id} className="flex justify-between items-center bg-base-200/50 p-3 rounded-lg border border-base-300 active:bg-base-200 transition-colors">
                    {editId === a.id ? (
                      <div className="flex gap-2 w-full">
                        <input
                          autoFocus
                          className="input input-xs input-bordered flex-1"
                          value={editName}
                          onChange={e => setEditName(e.target.value)}
                        />
                        <button onClick={() => handleSaveEdit(a.id)} className="btn btn-xs btn-success btn-square"><Check size={14}/></button>
                        <button onClick={() => setEditId(null)} className="btn btn-xs btn-ghost btn-square text-error"><X size={14}/></button>
                      </div>
                    ) : (
                      <>
                        <span className="text-xs font-bold capitalize truncate pr-2">{a.name}</span>
                        <div className="flex gap-1">
                          <button onClick={() => { setEditId(a.id); setEditName(a.name); }} className="p-2 text-primary active:scale-90"><Edit size={16} /></button>
                          <button onClick={() => { setDeleteId(a.id); setIsModalOpen(true); }} className="p-2 text-error active:scale-90"><Trash2 size={16} /></button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-2 bg-base-200/50 border-t border-base-200 text-[10px] font-bold text-center uppercase opacity-40">
            {filteredAssetTypes.length} types available
          </div>
        </section>
      </main>

      <ConfirmModal
        isOpen={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onConfirm={handleDelete}
        isLoading={isDeleting}
        buttonText="Delete"
        message="Delete this asset type?"
      />
    </div>
  );
}