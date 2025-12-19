'use client';

import { useState, useEffect, FormEvent, useMemo } from "react";
import { toast } from "react-toastify";
import { Edit, Trash2, Check, X, Plus } from "lucide-react";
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

export default function AssetSubcategoriesPageMobile() {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

  const [categories, setCategories] = useState<AssetCategory[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | "">(""); 
  const [viewCategoryId, setViewCategoryId] = useState<number | "">(""); 

  const [subcategories, setSubcategories] = useState<AssetSubcategory[]>([]);
  const [subLoading, setSubLoading] = useState(false);

  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const [editId, setEditId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");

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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !selectedCategoryId) return;
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/asset_subcategories`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ name: name.trim().toLowerCase(), category_id: selectedCategoryId })
      });
      if (!res.ok) throw new Error();
      const newSub = await res.json();
      setSubcategories(prev => [...prev, newSub]);      
      setName("");
      toast.success("Created!");
    } catch {
      toast.error("Failed to create");
    } finally {
      setLoading(false);
    }
  };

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
      toast.success("Updated");
    } catch {
      toast.error("Update failed");
    }
  };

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
      toast.success("Deleted");
    } catch {
      toast.error("Delete failed");
    } finally {
      setIsDeleting(false);
      setIsModalOpen(false);
      setDeleteId(null);
    }
  };

  const filteredSubs = useMemo(() => {
    if (viewCategoryId === "") return [];
    return subcategories.filter(s => s.category_id === viewCategoryId);
  }, [subcategories, viewCategoryId]);

  return (
    <div className="w-full max-w-md mx-auto mt-20">

      <main className="flex-1 overflow-y-auto p-3 flex flex-col gap-4">
        
        {/* --- Create Section (Compact) --- */}
        <section className="collapse collapse-arrow bg-base-100 shadow-sm border border-base-300 rounded-xl">
          <input type="checkbox" /> 
          <div className="collapse-title font-bold text-sm flex items-center gap-2">
            <Plus size={18} className="text-primary" /> 
            <p className="text-xl font-bold mb-4">ADD NEW SUBCATEGORY</p>
          </div>
          <div className="collapse-content">
            <form onSubmit={handleSubmit} className="flex flex-col gap-3 pt-2">
              <select
                className="select select-bordered select-sm w-full"
                value={selectedCategoryId}
                onChange={e => setSelectedCategoryId(Number(e.target.value))}
              >
                <option value="">Select Category</option>
                {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
              </select>

              <input
                type="text"
                className="input input-bordered input-sm w-full"
                placeholder="Subcategory name"
                value={name}
                onChange={e => setName(e.target.value)}
                disabled={!selectedCategoryId}
              />

              <button
                className="btn btn-primary btn-sm w-full"
                type="submit"
                disabled={!selectedCategoryId || loading}
              >
                {loading ? "Saving..." : "Create"}
              </button>
            </form>
          </div>
        </section>

        {/* --- List Section --- */}
        <section className="flex-1 flex flex-col bg-base-100 rounded-xl shadow-sm border border-base-300 overflow-hidden min-h-0">
          <div className="p-4 flex flex-col gap-3 flex-none border-b border-base-200">
            <h2 className=" text-lg font-bold mb-3">
              Subcategory List
            </h2>
            
            <select 
              className="select select-sm select-primary w-full"
              value={viewCategoryId}
              onChange={(e) => setViewCategoryId(e.target.value === "" ? "" : Number(e.target.value))}
            >
              <option value="">Filter by Category...</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name.toUpperCase()}</option>
              ))}
            </select>
          </div>

          <div className="flex-1 overflow-y-auto p-3"> 
            {subLoading ? (
              <div className="flex justify-center p-10"><span className="loading loading-spinner text-primary"></span></div>
            ) : viewCategoryId === "" ? (
              <div className="text-center py-10 text-xs italic opacity-40">Select a category to view items</div>
            ) : filteredSubs.length === 0 ? (
              <div className="text-center py-10 text-xs italic opacity-40">No subcategories found</div>
            ) : (
              <div className="flex flex-col gap-2">
                {filteredSubs.map(sub => (
                  <div key={sub.id} className="flex justify-between items-center bg-base-200/50 p-3 rounded-lg border border-base-300 active:scale-[0.98] transition-transform">
                    {editId === sub.id ? (
                      <div className="flex gap-2 w-full">
                        <input
                          autoFocus
                          className="input input-sm input-bordered flex-1"
                          value={editName}
                          onChange={e => setEditName(e.target.value)}
                        />
                        <button onClick={() => handleSaveEdit(sub.id)} className="btn btn-sm btn-success btn-square">
                          <Check size={16} />
                        </button>
                        <button onClick={() => setEditId(null)} className="btn btn-sm btn-ghost btn-square text-error">
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <span className="text-sm font-medium capitalize truncate pr-4">{sub.name}</span>
                        <div className="flex gap-3">
                          <button onClick={() => { setEditId(sub.id); setEditName(sub.name); }} className="p-2 text-primary">
                            <Edit size={18} />
                          </button>
                          <button onClick={() => { setDeleteId(sub.id); setIsModalOpen(true); }} className="p-2 text-error">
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
          
          <div className="p-3 bg-base-200/50 border-t border-base-200 text-[10px] font-bold text-center uppercase opacity-50">
            {filteredSubs.length} items listed
          </div>
        </section>
      </main>

      <ConfirmModal
        isOpen={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onConfirm={handleDelete}
        isLoading={isDeleting}
        buttonText="Delete"
        message="Delete this item?"
      />
    </div>
  );
}