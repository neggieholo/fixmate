/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useState, useEffect, useMemo, FormEvent } from "react";
import { toast } from "react-toastify";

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
  const [selectedAssetType, setSelectedAssetType] = useState<number | "">("");
  const [selectedTaskCategory, setSelectedTaskCategory] = useState<number | "">("");

  const [taskName, setTaskName] = useState("");
  const [standardValue, setStandardValue] = useState("");
  const [unit, setUnit] = useState("");
  const [remarks, setRemarks] = useState("");

  const [creating, setCreating] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loadingTasks, setLoadingTasks] = useState(true);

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

  /* ---------------- Filtered Lists ---------------- */
  const filteredSubcategories = useMemo(() => subcategories.filter(s => selectedCategory ? s.category_id === selectedCategory : true), [subcategories, selectedCategory]);
  const filteredAssetTypes = useMemo(() => assetTypes.filter(a => selectedSubcategory ? a.subcategory_id === selectedSubcategory : true), [assetTypes, selectedSubcategory]);
  const filteredTaskCategories = useMemo(() => taskCategories.filter(tc => selectedSubcategory ? tc.subcategory_ids.includes(selectedSubcategory as number) : true), [taskCategories, selectedSubcategory]);
  const filteredTasks = useMemo(() => tasks.filter(t => {
    if (selectedTaskCategory && t.task_category_id !== selectedTaskCategory) return false;
    if (selectedAssetType && t.asset_type_id !== selectedAssetType) return false;
    if (selectedSubcategory) { const asset = assetTypes.find(a => a.id === t.asset_type_id); if (!asset || asset.subcategory_id !== selectedSubcategory) return false; }
    if (selectedCategory) { const asset = assetTypes.find(a => a.id === t.asset_type_id); const sub = subcategories.find(s => s.id === asset?.subcategory_id); if (!sub || sub.category_id !== selectedCategory) return false; }
    return true;
  }), [tasks, selectedCategory, selectedSubcategory, selectedAssetType, selectedTaskCategory, assetTypes, subcategories]);

  const handleCreateTask = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedAssetType || !selectedTaskCategory || !taskName.trim()) return;
    setCreating(true);
    try {
      const res = await fetch(`${BASE_URL}/api/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          asset_type_id: selectedAssetType,
          task_category_id: selectedTaskCategory,
          name: taskName.trim(),
          standard_value: standardValue.trim() || null,
          unit: unit.trim() || null,
          remarks: remarks.trim() || null
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create task");
      setTasks(prev => [...prev, data]);
      toast.success("Task created successfully");
      setTaskName(""); setStandardValue(""); setUnit(""); setRemarks("");
      setSelectedCategory(""); setSelectedSubcategory(""); setSelectedAssetType(""); setSelectedTaskCategory("");
    } catch (err: any) { toast.error(err.message || "Failed to create task"); }
    finally { setCreating(false); }
  };

  return (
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
                <select className="select select-bordered w-full" value={selectedCategory} onChange={e => { setSelectedCategory(Number(e.target.value)); setSelectedSubcategory(""); setSelectedAssetType(""); setSelectedTaskCategory(""); }}>
                  <option value="">Select category</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div className="flex-1">
                <label className="label font-bold">Subcategory</label>
                <select className="select select-bordered w-full" value={selectedSubcategory} onChange={e => { setSelectedSubcategory(Number(e.target.value)); setSelectedAssetType(""); setSelectedTaskCategory(""); }} disabled={!selectedCategory}>
                  <option value="">Select subcategory</option>
                  {filteredSubcategories.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>
            </div>

            {/* Asset Type + Task Category */}
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="label font-bold">Asset Type</label>
                <select className="select select-bordered w-full" value={selectedAssetType} onChange={e => { setSelectedAssetType(Number(e.target.value)); setSelectedTaskCategory(""); }} disabled={!selectedSubcategory}>
                  <option value="">Select asset type</option>
                  {filteredAssetTypes.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                </select>
              </div>
              <div className="flex-1">
                <label className="label font-bold">Task Category</label>
                <select className="select select-bordered w-full" value={selectedTaskCategory} onChange={e => setSelectedTaskCategory(Number(e.target.value))} disabled={!selectedAssetType}>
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
              <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={!taskName.trim() || !selectedAssetType || !selectedTaskCategory || creating}>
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
            <select className="select select-bordered w-auto" value={selectedCategory} onChange={e => setSelectedCategory(Number(e.target.value))}>
              <option value="">All Categories</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <select className="select select-bordered w-auto" value={selectedSubcategory} onChange={e => setSelectedSubcategory(Number(e.target.value))} disabled={!selectedCategory}>
              <option value="">All Subcategories</option>
              {filteredSubcategories.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            <select className="select select-bordered w-auto" value={selectedAssetType} onChange={e => setSelectedAssetType(Number(e.target.value))} disabled={!selectedSubcategory}>
              <option value="">All Asset Types</option>
              {filteredAssetTypes.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
            <select className="select select-bordered w-auto" value={selectedTaskCategory} onChange={e => setSelectedTaskCategory(Number(e.target.value))} disabled={!selectedAssetType}>
              <option value="">All Task Categories</option>
              {filteredTaskCategories.map(tc => <option key={tc.id} value={tc.id}>{tc.name}</option>)}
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
                  return (
                    <div key={t.id} className="flex justify-between items-center bg-base-200/50 p-3 rounded-lg border border-base-300">
                      <div className="flex flex-col">
                        <span className="font-semibold">{t.name}</span>
                        <span className="text-sm text-base-content/50">{assetType?.name} - {taskCat?.name} {t.standard_value ? `| ${t.standard_value} ${t.unit || ''}` : ''}</span>
                        {t.remarks && <span className="text-xs italic">{t.remarks}</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      </div>

    </div>
  );
}
