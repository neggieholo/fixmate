/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useState, useEffect, useMemo, FormEvent } from "react";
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

interface TaskCategory {
  id: number;
  name: string;
  subcategory_ids: number[];
}

export default function TaskCategoriesPage() {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

  /* ---------------- Categories & Subcategories ---------------- */
  const [categories, setCategories] = useState<AssetCategory[]>([]);
  const [subcategories, setSubcategories] = useState<AssetSubcategory[]>([]);

  /* ---------------- Task Categories ---------------- */
  const [taskCategories, setTaskCategories] = useState<TaskCategory[]>([]);
  const [loadingTaskCategories, setLoadingTaskCategories] = useState(true);

  /* ---------------- Create ---------------- */
  const [newTaskCategory, setNewTaskCategory] = useState("");
  const [selectMode, setSelectMode] = useState<"all" | "specify">("all");
  const [selectedSubcategoryIds, setSelectedSubcategoryIds] = useState<number[]>([]);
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

  const [isSpecifyOpen, setIsSpecifyOpen] = useState(false);


  /* ---------------- Fetch Initial Data ---------------- */
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch categories
        try {
          const catRes = await fetch(`${BASE_URL}/api/asset_categories`, { credentials: "include" });
          const catData = await catRes.json();
          setCategories(catData.categories || []);
        } catch {
          toast.error("Failed to load categories");
        }

        // Fetch subcategories
        try {
          const subRes = await fetch(`${BASE_URL}/api/asset_subcategories`, { credentials: "include" });
          const subData = await subRes.json();
          setSubcategories(subData || []);
        } catch {
          toast.error("Failed to load subcategories");
        }

        // Fetch task categories
        try {
          const taskRes = await fetch(`${BASE_URL}/api/task_categories`, { credentials: "include" });
          const taskData = await taskRes.json();
          setTaskCategories(taskData || []);
        } catch {
          toast.error("Failed to load task categories");
        }

      } finally {
        setLoadingTaskCategories(false);
      }
    };

    fetchData();
  }, [BASE_URL]);


  /* ---------------- Filtered Subcategories for Specify Mode ---------------- */
  const subsByCategory = useMemo(() => {
    const map: Record<number, AssetSubcategory[]> = {};
    categories.forEach(c => {
      map[c.id] = subcategories.filter(s => s.category_id === c.id);
    });
    return map;
  }, [categories, subcategories]);

  /* ---------------- Create Task Category ---------------- */
  const handleCreateTaskCategory = async (e: FormEvent) => {
    e.preventDefault();
    if (!newTaskCategory.trim() || (selectMode === "specify" && selectedSubcategoryIds.length === 0)) return;

    setCreating(true);
    try {
      const subcategory_ids = selectMode === "all" ? subcategories.map(s => s.id) : selectedSubcategoryIds;

      const res = await fetch(`${BASE_URL}/api/task_categories`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ name: newTaskCategory.trim().toLowerCase(), subcategory_ids })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create task category");

      setTaskCategories(prev => [...prev, data.taskcategory]);
      setNewTaskCategory("");
      setSelectedSubcategoryIds([]);
      setSelectMode("all");
      toast.success("Task category created");
    } catch (err: any) {
      toast.error(err.message || "Failed to create task category");
    } finally {
      setCreating(false);
    }
  };

  /* ---------------- Edit Task Category ---------------- */
  const handleSaveEdit = async (id: number) => {
    if (!editName.trim()) return;
    try {
      const res = await fetch(`${BASE_URL}/api/task_categories/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ name: editName.trim().toLowerCase() })
      });
      if (!res.ok) throw new Error();
      const updated = await res.json();
      setTaskCategories(prev => prev.map(t => (t.id === id ? updated : t)));
      setEditId(null);
      setEditName("");
      toast.success("Task category updated");
    } catch {
      toast.error("Update failed");
    }
  };

  /* ---------------- Delete Task Category ---------------- */
  const handleDelete = async () => {
    if (!deleteId) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`${BASE_URL}/api/task_categories/${deleteId}`, {
        method: "DELETE",
        credentials: "include"
      });
      if (!res.ok) throw new Error();
      setTaskCategories(prev => prev.filter(t => t.id !== deleteId));
      toast.success("Task category deleted");
    } catch {
      toast.error("Delete failed");
    } finally {
      setIsDeleting(false);
      setIsModalOpen(false);
      setDeleteId(null);
    }
  };

  /* ---------------- Filter Task Categories ---------------- */
  const filteredTaskCategories = useMemo(() => {
    return taskCategories.filter(tc => {
      if (viewSubcategory) return tc.subcategory_ids.includes(viewSubcategory as number);
      if (viewCategory) return tc.subcategory_ids.some(subId => subcategories.find(s => s.id === subId)?.category_id === viewCategory);
      return true;
    });
  }, [taskCategories, viewCategory, viewSubcategory, subcategories]);

  return (
    <div className="mx-auto p-4 flex flex-col gap-6 relative">

      {/* ----------- Create Task Category ----------- */}
      <div className="card bg-base-100 shadow-xl border border-base-200">
        <div className="card-body">
          <h2 className="card-title text-3xl uppercase font-extrabold text-primary">
            Create Task Category
          </h2>

          <form onSubmit={handleCreateTaskCategory} className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
            {/* Task Category Name */}
            <div className="form-control md:col-span-2">
              <label className="label font-bold text-base-content/70">Task Category Name</label>
              <input
                type="text"
                className="input input-bordered w-full"
                placeholder="e.g. Electrical"
                value={newTaskCategory}
                onChange={e => setNewTaskCategory(e.target.value)}
              />
            </div>

            {/* Radio buttons: All / Specify */}
            <div className="flex flex-col justify-end gap-2">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="selectMode"
                  value="all"
                  checked={selectMode === "all"}
                  onChange={() => setSelectMode("all")}
                />
                All
              </label>
              <label 
                className="flex items-center gap-2 text-sm"
                onClick={() => {
                  setSelectMode("specify");
                  setIsSpecifyOpen(true);
                }}>
                <input
                  type="radio"
                  name="selectMode"
                  value="specify"
                  checked={selectMode === "specify"}
                  onChange={() => {
                    setSelectMode("specify");
                    setIsSpecifyOpen(true);
                  }}
                />
                Specify
              </label>
            </div>

            {/* Specify subcategories overlay */}
            {isSpecifyOpen && (
              <div className="fixed inset-0 z-50 bg-black/20 flex items-center justify-center p-4">
                {/* Modal content */}
                <div className="bg-base-100 rounded-lg p-6 max-h-[80vh] min-w-[30%] max-w-[60%] w-full overflow-hidden relative">
                  
                  {/* Close button */}
                  <button
                    className="absolute top-2 right-2 btn btn-sm btn-ghost"
                    onClick={() => setIsSpecifyOpen(false)}
                  >
                    <X size={16} />
                  </button>

                  <h2 className="text-xl text-primary font-bold mb-4">Select Subcategories</h2>

                  <div className="flex flex-col gap-6  overflow-y-auto max-h-[60vh] pr-2 custom-scrollbar">
                    {categories.map(c => (
                      <div key={c.id} className="flex flex-col gap-2">
                        <div className="font-bold capitalize">{c.name}</div>

                        {subsByCategory[c.id] && subsByCategory[c.id].length > 0 ? (
                          <div className="flex gap-2 overflow-x-auto max-w-full py-1 capitalize">
                            {subsByCategory[c.id].map(sub => (
                              <label key={sub.id} className="flex items-center gap-1 text-sm whitespace-nowrap">
                                <input
                                  type="checkbox"
                                  checked={selectedSubcategoryIds.includes(sub.id)}
                                  onChange={e => {
                                    if (e.target.checked)
                                      setSelectedSubcategoryIds(prev => [...prev, sub.id]);
                                    else
                                      setSelectedSubcategoryIds(prev => prev.filter(id => id !== sub.id));
                                  }}
                                />
                                {sub.name}
                              </label>
                            ))}
                          </div>
                        ) : (
                          <div className="text-sm italic text-base-content/50">No subcategories for this category</div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Save button */}
                  <div className="flex justify-end mt-4">
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => setIsSpecifyOpen(false)}
                    >
                      Save
                    </button>
                  </div>

                </div>
              </div>
            )}

            {/* Submit button */}
            <div className="md:col-span-4 card-actions justify-end mt-2">
              <button
                type="submit"
                className="btn btn-primary px-8"
                disabled={!newTaskCategory.trim() || (selectMode === "specify" && selectedSubcategoryIds.length === 0) || creating}
              >
                {creating ? <span className="loading loading-spinner"></span> : "Add Task Category"}
              </button>
            </div>
          </form>
        </div>
      </div>


      {/* ----------- View / Filter Task Categories ----------- */}
      <div className="card bg-base-100 shadow-xl border border-base-200 h-[60vh] overflow-hidden">
        <div className="card-body h-full flex flex-col">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 flex-none">
            <h2 className="text-xl font-extrabold uppercase tracking-tight">
              All Task Categories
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
                {subcategories.filter(s => s.category_id === viewCategory).map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
          </div>

          <div className="divider flex-none my-2"></div>

          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar py-2">
            {loadingTaskCategories ? (
              <div className="flex justify-center p-10"><span className="loading loading-spinner loading-lg text-primary"></span></div>
            ) : filteredTaskCategories.length === 0 ? (
              <div className="text-center py-10 bg-base-200/30 rounded-lg border-2 border-dashed border-base-300">
                <p className="text-base-content/50 italic">No task categories found</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-2">
                {filteredTaskCategories.map(tc => (
                  <div key={tc.id} className="flex justify-between items-center bg-base-200/50 p-3 rounded-lg border border-base-300 group hover:bg-base-200 transition-colors">
                    {editId === tc.id ? (
                      <div className="flex gap-2 w-full">
                        <input
                          autoFocus
                          className="input input-sm input-bordered flex-1"
                          value={editName}
                          onChange={e => setEditName(e.target.value)}
                        />
                        <div className="flex gap-1">
                          <button onClick={() => handleSaveEdit(tc.id)} className="btn btn-sm btn-success btn-square"><Check size={18} /></button>
                          <button onClick={() => setEditId(null)} className="btn btn-sm btn-ghost btn-square text-error"><X size={18} /></button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <span className="font-semibold text-base-content">{tc.name}</span>
                        <div className="flex gap-4">
                          <button onClick={() => { setEditId(tc.id); setEditName(tc.name); }} className="text-primary hover:scale-110 transition-transform"><Edit size={18} /></button>
                          <button onClick={() => { setDeleteId(tc.id); setIsModalOpen(true); }} className="text-error hover:scale-110 transition-transform"><Trash2 size={18} /></button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex-none pt-4 text-xs font-bold text-base-content/30 uppercase">
            Showing {filteredTaskCategories.length} task categories
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onConfirm={handleDelete}
        isLoading={isDeleting}
        buttonText="Delete"
        message="Are you sure you want to delete this task category?"
      />
    </div>
  );
}
