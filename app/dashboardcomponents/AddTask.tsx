"use client";

import React, { useState } from "react";
import { Asset, TaskCategorySummary, ScheduleFormData } from "@/app/utlis/interfaces";

import AssetsList from "./AssetsList";
import TaskCategoryList from "./TaskCategoryList";
import SuggestedTasksList from "./SuggestedTasksList";
import { SuggestedTask } from "@/app/utlis/interfaces";
import AddScheduleDetailsForm from "./AddScheduleDetailsForm";
import AddTaskDetailsForm from "./AddTaskDetailsForm";

const AddSchedulePage: React.FC = () => {
  const [formData, setFormData] = useState<ScheduleFormData>({
    name: "",
    linked_asset: null,
    task_category: null,
    suggested_task: null,
    frequency: "",
    start_date: "",
    end_date: "",
    status: "active",
    notes: "",
  });

  const handleAssetSelect = (asset: Asset | null) => {
    setFormData((prev) => ({
      ...prev,
      linked_asset: asset,
      task_category: null, // reset task category when selecting a new asset
    }));
  };

  const handleTaskCategorySelect = (taskCategory: TaskCategorySummary | null) => {
    setFormData((prev) => ({
      ...prev,
      task_category: taskCategory,
    }));
  };

  const handleSuggestedTasksSelect = (suggestedTask: SuggestedTask | null) => {
    setFormData((prev) => ({
      ...prev,
      suggested_task: suggestedTask,
    }));
  };

  return (
    <div className="w-full h-full flex flex-col">
      {/* SHOW ASSET LIST ONLY IF NO ASSET SELECTED */}
      {!formData.linked_asset && (
        <div className="w-full h-full flex-1 overflow-hidden">
          <AssetsList
            selectedAsset={formData.linked_asset}
            onSelectAsset={handleAssetSelect}
          />
        </div>
      )}

      {/* SHOW TASK CATEGORY LIST ONLY IF ASSET IS SELECTED AND TASK CATEGORY NOT SELECTED */}
      {formData.linked_asset && !formData.task_category && (
        <div className="w-full h-full flex-1 overflow-hidden">
          <TaskCategoryList
            selectedAsset={formData.linked_asset}
            onSelectTaskCategory={handleTaskCategorySelect}
            onBack={() => handleAssetSelect(null)} // go back to asset selection
          />
        </div>
      )}

      {(formData.task_category && !formData.suggested_task) && (
        <div className="w-full h-full flex-1 overflow-hidden">
          <SuggestedTasksList
            taskCategoryId={formData.task_category.id}
            assetTypeId={formData.linked_asset?.asset_type_id ?? null}
            onSelectSuggestedTask={handleSuggestedTasksSelect}
            onBack={() => {handleTaskCategorySelect(null); handleSuggestedTasksSelect(null)}} // go back to asset selection
          />
        </div>
      )}

      {/* TODO: Add next step form (e.g., schedule details) after task category is selected */}
      {formData.suggested_task && (
          <AddTaskDetailsForm
            task={formData.suggested_task}
            assetName={formData.linked_asset?.name ?? ""}
            assetId={formData.linked_asset?.id ?? 0}
            onBack={() => handleSuggestedTasksSelect(null)}
          />
      )}
    </div>
  );
};

export default AddSchedulePage;
