/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useState, useEffect, useMemo, FormEvent, use } from "react";
import { toast } from "react-toastify";
import { Edit, Trash2} from "lucide-react";
import ConfirmModal from "../utlis/ConfirmModal";

interface AssetCategory { id: number; name: string; }
interface AssetSubcategory { id: number; name: string; category_id: number; }
interface AssetType { id: number; name: string; subcategory_id: number; }
interface TaskCategory { id: number; name: string; subcategory_ids: number[]; }
interface Task { id: number; asset_type_id: number; task_category_id: number; name: string; standard_value?: string; unit?: string; remarks?: string; }

export default function TasksPage() {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

  const [categories, setCategories] = useState<AssetCategory[]>([]);
  const [subcategories, setSubcategories] = useState<AssetSubcategory[]>([]);
  const [assetTypes, setAssetTypes] = useState<AssetType[]>([]);
  const [taskCategories, setTaskCategories] = useState<TaskCategory[]>([]);

  const [selectedCategory, setSelectedCategory] = useState<number | "">("");
  const [selectedSubcategory, setSelectedSubcategory] = useState<number | "">("");
  const [selectedAssetTypes, setSelectedAssetTypes] = useState<number[]>([]);
  const [selectedTaskCategory, setSelectedTaskCategory] = useState<number | "">("");

  const [selectedViewCategory, setSelectedViewCategory] = useState<number | "">("");
  const [selectedViewSubcategory, setSelectedViewSubcategory] = useState<number | "">("");
  const [selectedViewAssetType, setSelectedViewAssetType] = useState<number | "">("");
  const [selectedViewTaskCategory, setSelectedViewTaskCategory] = useState<number | "">("");

  const [taskName, setTaskName] = useState("");
  const [standardValue, setStandardValue] = useState("");
  const [unit, setUnit] = useState("");
  const [remarks, setRemarks] = useState("");

  const [creating, setCreating] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loadingTasks, setLoadingTasks] = useState(true);

  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [editName, setEditName] = useState("");
  const [editStandardValue, setEditStandardValue] = useState("");
  const [editUnit, setEditUnit] = useState("");
  const [editRemarks, setEditRemarks] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);

  /* ---------------- Delete ---------------- */
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const [refresh, setRefresh] = useState(false);



  /* ---------------- Fetch Data ---------------- */
  useEffect(() => {
    const fetchData = async () => {
      try { const res = await fetch(`${BASE_URL}/api/asset_categories`, { credentials: "include" }); setCategories((await res.json()).categories || []); } catch { toast.error("Failed to load categories"); }
      try { const res = await fetch(`${BASE_URL}/api/asset_subcategories`, { credentials: "include" }); setSubcategories(await res.json() || []); } catch { toast.error("Failed to load subcategories"); }
      try { const res = await fetch(`${BASE_URL}/api/asset_types`, { credentials: "include" }); setAssetTypes(await res.json() || []); } catch { toast.error("Failed to load asset types"); }
      try { const res = await fetch(`${BASE_URL}/api/task_categories`, { credentials: "include" }); setTaskCategories(await res.json() || []); } catch { toast.error("Failed to load task categories"); }
      try { const res = await fetch(`${BASE_URL}/api/suggested_tasks`, { credentials: "include" }); setTasks(await res.json() || []); } catch { toast.error("Failed to load tasks"); } finally { setLoadingTasks(false); }
    };
    fetchData();
  }, [BASE_URL]);

  useEffect(() => {
    if (selectedSubcategory) {
      setShowDropdown(true);  // open dropdown when subcategory is selected
    } else {
      setShowDropdown(false); // close dropdown if no subcategory
    }
  }, [selectedSubcategory, refresh]);

  const assetTypesDropdownToggle = () => {
  setShowDropdown(false); // always close when Done is clicked
  };



  /* ---------------- Filtered Lists ---------------- */
  const filteredSubcategories = useMemo(() => subcategories.filter(s => selectedCategory ? s.category_id === selectedCategory : false), [subcategories, selectedCategory]);
  const filteredAssetTypes = useMemo(() => assetTypes.filter(a => selectedSubcategory ? a.subcategory_id === selectedSubcategory : false), [assetTypes, selectedSubcategory]);
  const filteredTaskCategories = useMemo(() => taskCategories.filter(tc => selectedSubcategory ? tc.subcategory_ids.includes(selectedSubcategory as number) : false), [taskCategories, selectedSubcategory]);
  // const filteredTasks = useMemo(() => tasks.filter(t => {
  //   if (selectedTaskCategory && t.task_category_id !== selectedTaskCategory) return false;
  //   if (selectedAssetType && t.asset_type_id !== selectedAssetType) return false;
  //   if (selectedSubcategory) { const asset = assetTypes.find(a => a.id === t.asset_type_id); if (!asset || asset.subcategory_id !== selectedSubcategory) return false; }
  //   if (selectedCategory) { const asset = assetTypes.find(a => a.id === t.asset_type_id); const sub = subcategories.find(s => s.id === asset?.subcategory_id); if (!sub || sub.category_id !== selectedCategory) return false; }
  //   return true;
  // }), [tasks, selectedCategory, selectedSubcategory, selectedAssetType, selectedTaskCategory, assetTypes, subcategories]);

  const filteredViewSubcategories = useMemo(() => subcategories.filter(s => selectedViewCategory ? s.category_id === selectedViewCategory : false), [subcategories, selectedViewCategory]);
  const filteredViewAssetTypes = useMemo(() => assetTypes.filter(a => selectedViewSubcategory ? a.subcategory_id === selectedViewSubcategory : false), [assetTypes, selectedViewSubcategory]);
  const filteredViewTaskCategories = useMemo(() => taskCategories.filter(tc => selectedViewSubcategory ? tc.subcategory_ids.includes(selectedViewSubcategory as number) : false), [taskCategories, selectedViewSubcategory]);
  const filteredTasks = useMemo(() => {
  if (!selectedViewCategory && !selectedViewSubcategory && !selectedViewAssetType && !selectedViewTaskCategory) {
    // no filters applied → return empty list
    return [];
  }

  return tasks.filter(t => {
    if (selectedViewTaskCategory && t.task_category_id !== selectedViewTaskCategory) return false;
    if (selectedViewAssetType && t.asset_type_id !== selectedViewAssetType) return false;
    if (selectedViewSubcategory) {
      const asset = assetTypes.find(a => a.id === t.asset_type_id);
      if (!asset || asset.subcategory_id !== selectedViewSubcategory) return false;
    }
    if (selectedViewCategory) {
      const asset = assetTypes.find(a => a.id === t.asset_type_id);
      const sub = subcategories.find(s => s.id === asset?.subcategory_id);
      if (!sub || sub.category_id !== selectedViewCategory) return false;
    }
    return true;
  });
}, [tasks, selectedViewCategory, selectedViewSubcategory, selectedViewAssetType, selectedViewTaskCategory, assetTypes, subcategories]);


  const handleCreateTask = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedAssetTypes || !selectedTaskCategory || !taskName.trim()) return;
    setCreating(true);
    try {
      const res = await fetch(`${BASE_URL}/api/suggested_tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          asset_type_ids: selectedAssetTypes,
          task_category_id: selectedTaskCategory,
          name: taskName.trim(),
          standard_value: standardValue.trim() || null,
          unit: unit.trim() || null,
          remarks: remarks.trim() || null
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create task");
      setTasks(prev => [...prev, ...data.createdTasks]);
      if (data.createdTasks.length) {
        toast.success(`Task created for ${data.createdTasks.length} asset type(s)`);
      }

      // Show toast for tasks that already existed
      if (data.existingTasks.length) {
        toast.info(`${data.existingTasks.length} asset type(s) already had this task`);
      }
      setTaskName(""); setStandardValue(""); setUnit(""); setRemarks("");
      setSelectedCategory(""); setSelectedSubcategory(""); setSelectedAssetTypes([]); setSelectedTaskCategory("");
    } catch (err: any) { toast.error(err.message || "Failed to create task"); }
    finally { setCreating(false); }
  };

  const openEdit = (task: Task) => {
    setEditingTask(task);
    setEditName(task.name);
    setEditStandardValue(task.standard_value || "");
    setEditUnit(task.unit || "");
    setEditRemarks(task.remarks || "");
  };


  const saveEdit = async () => {
  if (!editingTask) return;

  setSavingEdit(true);
    try {
      const res = await fetch(`${BASE_URL}/api/suggested_tasks/${editingTask.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          name: editName.trim(),
          standard_value: editStandardValue.trim() || null,
          unit: editUnit.trim() || null,
          remarks: editRemarks.trim() || null
        })  
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Update failed");

      setTasks(prev =>
        prev.map(t => (t.id === data.id ? data : t))
      );

      toast.success("Task updated");
      setEditingTask(null);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSavingEdit(false);
    }
  };

    const handleDelete = async () => {
    try {
      setIsDeleting(true);
      const res = await fetch(`${BASE_URL}/api/suggested_tasks/${deleteId}`, {
        method: "DELETE",
        credentials: "include"
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Delete failed");

      setTasks(prev => prev.filter(t => t.id !== deleteId));
      toast.success("Task deleted");
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setIsDeleting(false);
      setIsModalOpen(false);
      setDeleteId(null);
    }
  };



  return (
    <>
      <div className="p-4 flex flex-col gap-6">
        {/* CREATE TASK */}
        <div className="card bg-base-100 shadow border border-base-200">
          <div className="card-body">
            <h2 className="card-title text-3xl uppercase font-extrabold text-primary">
              Create Suggestive Task
            </h2>

            <form onSubmit={handleCreateTask} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">

              {/* Category + Subcategory */}
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="label font-bold">Category</label>
                  <select className="select select-bordered w-full" value={selectedCategory} onChange={e => { setSelectedCategory(Number(e.target.value)); setSelectedSubcategory(""); setSelectedAssetTypes([]); setSelectedTaskCategory(""); }}>
                    <option value="">Select category</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div className="flex-1">
                  <label className="label font-bold">Subcategory</label>
                  <select className="select select-bordered w-full" value={selectedSubcategory} onChange={e => { setSelectedSubcategory(Number(e.target.value)); setSelectedAssetTypes([]); setSelectedTaskCategory("");}} disabled={!selectedCategory}>
                    <option value="">Select subcategory</option>
                    {filteredSubcategories.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                </div>
              </div>

              {/* Asset Type + Task Category */}
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="label font-bold">Asset Types</label>
                  <div className="relative">
                    <div className="min-h-10 rounded-md p-2 bg-base-200 absolute top-0 left-0 w-full z-10 border border-base-300">
                      {!showDropdown && <div className=" cursor-pointer w-full" onClick={()=> setRefresh(!refresh)}><span className="text-gray-400">Select Asset Type</span></div>}
                      {showDropdown && <div className="flex flex-col gap-1 ">
                        <div className="max-h-40 overflow-y-auto">
                          {filteredAssetTypes.length === 0 ? (
                            <p className="text-sm text-base-content/50 italic py-2">
                              No asset types for this subcategory
                            </p>) : 
                            (filteredAssetTypes.map(a => (
                              <label key={a.id} className="flex items-center gap-2 bg-white m-1 rounded">
                                <input
                                  type="checkbox"
                                  value={a.id}
                                  checked={selectedAssetTypes.includes(a.id)}
                                  onChange={() => {
                                    const id = a.id;
                                    setSelectedAssetTypes(prev =>
                                      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
                                    );
                                    setSelectedTaskCategory(""); // reset task category when asset type changes
                                  }}
                                  className="checkbox checkbox-primary"
                                />
                                {a.name}
                              </label>
                              ))
                            )}
                          </div>
                        <div className="flex justify-end">
                          <button type="button" className="btn btn-sm btn-outline mt-2" onClick={assetTypesDropdownToggle}> Done </button>
                        </div>
                      </div>}
                      
                    </div>
                  </div>
                </div>
                <div className="flex-1">
                  <label className="label font-bold">Task Category</label>
                  <select className="select select-bordered w-full" value={selectedTaskCategory} onChange={e => setSelectedTaskCategory(Number(e.target.value))} disabled={!selectedAssetTypes.length}>
                    <option value="">Select task category</option>
                    {filteredTaskCategories.map(tc => <option key={tc.id} value={tc.id}>{tc.name}</option>)}
                  </select>
                </div>
              </div>

              {/* Task Name | Standard Value | Unit */}
              <div className="flex gap-4 sm:col-span-2">
                <div className="w-1/2">
                  <label className="label font-bold">Task Name</label>
                  <input type="text" className="input input-bordered w-full" value={taskName} onChange={e => setTaskName(e.target.value)} placeholder="e.g. Check voltage" />
                </div>
                <div className="flex-1 flex gap-2">
                  <div className="flex-1">
                    <label className="label font-bold">Standard Value</label>
                    <input type="text" className="input input-bordered w-full" value={standardValue} onChange={e => setStandardValue(e.target.value)} />
                  </div>
                  <div className="flex-1">
                    <label className="label font-bold">Unit</label>
                    <input type="text" className="input input-bordered w-full" value={unit} onChange={e => setUnit(e.target.value)} />
                  </div>
                </div>
              </div>

              {/* Remarks */}
              <div className="sm:col-span-2">
                <label className="label font-bold">Remarks</label>
                <textarea className="textarea textarea-bordered w-full" value={remarks} onChange={e => setRemarks(e.target.value)} placeholder="Optional remarks..." />
              </div>

              {/* Submit */}
              <div className="sm:col-span-2 flex justify-end">
                <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={!taskName.trim() || !selectedAssetTypes.length || !selectedTaskCategory || creating}>
                  {creating ? "Saving..." : "Add Task"}
                </button>
              </div>

            </form>
          </div>
        </div>

        {/* VIEW TASKS */}
        <div className="card bg-base-100 shadow border border-base-200 h-[60vh] overflow-hidden">
          <div className="card-body h-full flex flex-col">

            {/* Filter selects above tasks */}
            <div className="flex flex-wrap gap-2 mb-2">
              <select className="select select-bordered w-auto" value={selectedViewCategory} onChange={e => setSelectedViewCategory(Number(e.target.value))}>
                <option value="">All Categories</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <select className="select select-bordered w-auto" value={selectedViewSubcategory} onChange={e => setSelectedViewSubcategory(Number(e.target.value))} disabled={!selectedViewCategory}>
                <option value="">All Subcategories</option>
                {filteredViewSubcategories.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
              <select className="select select-bordered w-auto" value={selectedViewAssetType} onChange={e => setSelectedViewAssetType(Number(e.target.value))} disabled={!selectedViewSubcategory}>
                <option value="">All Asset Types</option>
                {filteredViewAssetTypes.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
              </select>
              <select className="select select-bordered w-auto" value={selectedViewTaskCategory} onChange={e => setSelectedViewTaskCategory(Number(e.target.value))} disabled={!selectedViewAssetType}>
                <option value="">All Task Categories</option>
                {filteredViewTaskCategories.map(tc => <option key={tc.id} value={tc.id}>{tc.name}</option>)}
              </select>
            </div>

            <div className="divider my-2"></div>

            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar py-2">
              {loadingTasks ? (
                <div className="flex justify-center p-10"><span className="loading loading-spinner loading-lg text-primary"></span></div>
              ) : filteredTasks.length === 0 ? (
                <div className="text-center py-10 bg-base-200/30 rounded-lg border-2 border-dashed border-base-300"><p className="text-base-content/50 italic">No tasks found</p></div>
              ) : (
                <div className="grid grid-cols-1 gap-2">
                  {filteredTasks.map(t => {
                    const assetType = assetTypes.find(a => a.id === t.asset_type_id);
                    const taskCat = taskCategories.find(tc => tc.id === t.task_category_id);
                    
                    // 1. Key must be on the top-level element returned
                    return (
                      <div key={t.id}> 
                        {/* 2. Added optional chaining (?.) to prevent crash */}
                        {editingTask?.id === t.id ? (
                          <div className="modal modal-open">
                            <div className="modal-box">
                              <h3 className="font-bold text-lg mb-4">Edit Task</h3>
                              <div className="flex flex-col gap-3">
                                <input
                                  className="input input-bordered"
                                  value={editName}
                                  onChange={e => setEditName(e.target.value)}
                                  placeholder="Task name"
                                />
                                <div className="flex gap-2">
                                  <input
                                    className="input input-bordered flex-1"
                                    value={editStandardValue}
                                    onChange={e => setEditStandardValue(e.target.value)}
                                    placeholder="Standard value"
                                  />
                                  <input
                                    className="input input-bordered flex-1"
                                    value={editUnit}
                                    onChange={e => setEditUnit(e.target.value)}
                                    placeholder="Unit"
                                  />
                                </div>
                                <textarea
                                  className="textarea textarea-bordered"
                                  value={editRemarks}
                                  onChange={e => setEditRemarks(e.target.value)}
                                  placeholder="Remarks"
                                />
                              </div>
                              <div className="modal-action">
                                <button className="btn" onClick={() => setEditingTask(null)}>
                                  Cancel
                                </button>
                                <button
                                  className="btn btn-primary"
                                  onClick={saveEdit}
                                  disabled={savingEdit || !editName.trim()}
                                >
                                  {savingEdit ? "Saving..." : "Save"}
                                </button>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="flex justify-between items-center bg-base-200/50 p-3 rounded-lg border border-base-300">
                            <div className="flex flex-col">
                              <span className="font-semibold">{t.name}</span>
                              <span className="text-sm text-base-content/50">
                                {assetType?.name} – {taskCat?.name}
                                {t.standard_value ? ` | ${t.standard_value} ${t.unit || ""}` : ""}
                              </span>
                              {t.remarks && <span className="text-xs italic">{t.remarks}</span>}
                            </div>

                            <div className="flex gap-2">
                              <button
                                className="text-primary hover:bg-base-300 p-2 rounded-lg transition-colors"
                                onClick={() => openEdit(t)}
                                title="Edit task"
                              >
                                <Edit size={18} />
                              </button>
                              <button
                                className="text-error hover:bg-base-300 p-2 rounded-lg transition-colors"
                                onClick={() => { setDeleteId(t.id); setIsModalOpen(true); }}
                                title="Delete task"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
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
        message="Are you sure you want to delete this task?"
      />
    </>
  );
}
