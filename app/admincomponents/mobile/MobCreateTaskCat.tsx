/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useState, useEffect, useMemo, FormEvent } from "react";
import { toast } from "react-toastify";
import { Edit, Trash2, Check, X } from "lucide-react";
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

interface TaskCategory {
  id: number;
  name: string;
  subcategory_ids: number[];
}

export default function MobileTaskCategoriesPage() {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

  const [categories, setCategories] = useState<AssetCategory[]>([]);
  const [subcategories, setSubcategories] = useState<AssetSubcategory[]>([]);
  const [taskCategories, setTaskCategories] = useState<TaskCategory[]>([]);
  const [loadingTaskCategories, setLoadingTaskCategories] = useState(true);

  const [newTaskCategory, setNewTaskCategory] = useState("");
  const [selectMode, setSelectMode] = useState<"all" | "specify">("all");
  const [selectedSubcategoryIds, setSelectedSubcategoryIds] = useState<number[]>([]);
  const [creating, setCreating] = useState(false);

  const [editId, setEditId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");

  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [viewCategory, setViewCategory] = useState<number | "">("");
  const [viewSubcategory, setViewSubcategory] = useState<number | "">("");

  const [isSpecifyOpen, setIsSpecifyOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const catRes = await fetch(`${BASE_URL}/api/asset_categories`, { credentials: "include" });
        const catData = await catRes.json();
        setCategories(catData.categories || []);

        const subRes = await fetch(`${BASE_URL}/api/asset_subcategories`, { credentials: "include" });
        const subData = await subRes.json();
        setSubcategories(subData || []);

        const taskRes = await fetch(`${BASE_URL}/api/task_categories`, { credentials: "include" });
        const taskData = await taskRes.json();
        setTaskCategories(taskData || []);
      } catch {
        toast.error("Failed to load data");
      } finally {
        setLoadingTaskCategories(false);
      }
    };

    fetchData();
  }, [BASE_URL]);

  const subsByCategory = useMemo(() => {
    const map: Record<number, AssetSubcategory[]> = {};
    categories.forEach(c => {
      map[c.id] = subcategories.filter(s => s.category_id === c.id);
    });
    return map;
  }, [categories, subcategories]);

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

  const filteredTaskCategories = useMemo(() => {
    return taskCategories.filter(tc => {
      if (viewSubcategory) return tc.subcategory_ids.includes(viewSubcategory as number);
      if (viewCategory) return tc.subcategory_ids.some(subId => subcategories.find(s => s.id === subId)?.category_id === viewCategory);
      return true;
    });
  }, [taskCategories, viewCategory, viewSubcategory, subcategories]);

  return (
    <div className="mx-auto p-4 flex flex-col gap-4 mt-20">

      {/* CREATE */}
      <div className="card bg-base-100 shadow-md border border-base-300 rounded-xl">
        <div className="card-body gap-3">
          <p className="text-lg font-bold text-primary">ADD TASK CATEGORY</p>

          <form onSubmit={handleCreateTaskCategory} className="flex flex-col gap-3">
            <input
              type="text"
              className="input input-bordered w-full"
              placeholder="Task category name"
              value={newTaskCategory}
              onChange={e => setNewTaskCategory(e.target.value)}
            />

            <div className="flex gap-2">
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

            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={creating}
            >
              {creating ? "Saving..." : "Add Task Category"}
            </button>
          </form>
        </div>
      </div>

      {/* SPECIFY MODAL */}
      {isSpecifyOpen && (
        <div className="fixed inset-0 z-50 bg-black/20 flex flex-col p-4 justify-center max-w-md mx-auto max-h-screen">
            <div className="h-[70%] flex flex-col overflow-y-auto">
                <div className="flex items-center justify-between p-4 border-b bg-base-100">
                    <h2 className="font-bold text-lg">Select Subcategories</h2>
                    <button onClick={() => setIsSpecifyOpen(false)}><X /></button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 bg-base-100">
                    {categories.map(c => (
                    <div key={c.id} className="flex flex-col gap-2">
                        <div className="font-semibold">{c.name}</div>
                        {subsByCategory[c.id]?.length ? (
                        subsByCategory[c.id].map(sub => (
                            <label key={sub.id} className="flex items-center gap-2 p-2 border rounded-lg">
                            <input
                                type="checkbox"
                                checked={selectedSubcategoryIds.includes(sub.id)}
                                onChange={e =>
                                setSelectedSubcategoryIds(prev =>
                                    e.target.checked ? [...prev, sub.id] : prev.filter(id => id !== sub.id)
                                )
                                }
                            />
                            {sub.name}
                            </label>
                        ))
                        ) : (
                        <div className="text-sm italic opacity-60">No subcategories for this category</div>
                        )}
                    </div>
                    ))}
                </div>
          </div>

          <div className="p-4 border-t bg-base-100">
            <button
              className="btn btn-primary w-full"
              onClick={() => setIsSpecifyOpen(false)}
            >
              Save Selection
            </button>
          </div>
        </div>
      )}

      {/* LIST */}
      <div className="card bg-base-100 shadow-md border border-base-300 rounded-xl">
        <div className="card-body gap-3">

          <h2 className="font-bold text-lg">Task Categories</h2>

          <select
            className="select select-sm w-full"
            value={viewCategory}
            onChange={e => { setViewCategory(Number(e.target.value)); setViewSubcategory(""); }}
          >
            <option value="">Filter by category</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>

          <select
            className="select select-sm w-full"
            value={viewSubcategory}
            onChange={e => setViewSubcategory(Number(e.target.value))}
            disabled={!viewCategory}
          >
            <option value="">Filter by subcategory</option>
            {subcategories.filter(s => s.category_id === viewCategory).map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>

          {loadingTaskCategories ? (
            <div className="text-center py-4">Loading...</div>
          ) : filteredTaskCategories.length === 0 ? (
            <div className="text-center py-6 italic opacity-50 border rounded-lg">No task categories found</div>
          ) : (
            filteredTaskCategories.map(tc => (
              <div key={tc.id} className="flex justify-between items-center p-2 border rounded-lg">
                {editId === tc.id ? (
                  <div className="flex gap-2 w-full">
                    <input
                      autoFocus
                      className="input input-sm input-bordered flex-1"
                      value={editName}
                      onChange={e => setEditName(e.target.value)}
                    />
                    <div className="flex gap-1">
                      <button onClick={() => handleSaveEdit(tc.id)} className="btn btn-sm btn-success btn-square"><Check size={16} /></button>
                      <button onClick={() => setEditId(null)} className="btn btn-sm btn-ghost btn-square text-error"><X size={16} /></button>
                    </div>
                  </div>
                ) : (
                  <>
                    <span>{tc.name}</span>
                    <div className="flex gap-2">
                      <button onClick={() => { setEditId(tc.id); setEditName(tc.name); }}><Edit size={16} /></button>
                      <button onClick={() => { setDeleteId(tc.id); setIsModalOpen(true); }}><Trash2 size={16} /></button>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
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
