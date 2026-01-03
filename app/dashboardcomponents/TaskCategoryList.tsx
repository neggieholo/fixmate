import React, { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";

import { Asset, TaskCategorySummary } from "../utlis/interfaces";

interface TaskCategoryProps {
  selectedAsset: Asset | null;
  onSelectTaskCategory: (taskCategory: TaskCategorySummary) => void;
  onBack: () => void;
}

const TaskCategoryList: React.FC<TaskCategoryProps> = ({
    selectedAsset,
    onSelectTaskCategory,
    onBack
}) => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL!;
  const [taskCategories, setTaskCategories] = useState<TaskCategorySummary[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!selectedAsset?.asset_type_id && !selectedAsset?.subcategory_id) return;
    

    const fetchCategories = async () => {
      try {
        setLoading(true);
        // Build query parameters
        const queryParams = new URLSearchParams();

        // If you have an asset type ID
        if (selectedAsset.asset_type_id) {
          queryParams.append("assetTypeId", String(selectedAsset.asset_type_id));
        } else {
          queryParams.append("subcategoryId", String(selectedAsset.subcategory_id));
        }

        // Fetch from the combined endpoint
        const res = await fetch(
          `${baseUrl}/api/task_categories/by_sub_assetType?${queryParams.toString()}`,
          { credentials: "include" }
        );

        if (!res.ok) {
          throw new Error("Request failed");
        }

        const data: TaskCategorySummary[] = await res.json();
        setTaskCategories(data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load task categories");
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, [baseUrl, selectedAsset?.asset_type_id, selectedAsset?.subcategory_id]);

  return (
    <div className="w-full">
      <h2 className="text-start text-3xl font-extrabold text-primary uppercase tracking-tight mb-12 mt-10">
        Select Task Category
      </h2>

      <nav className="navbar flex justify-end px-6">
        <button className="btn btn-sm btn-ghost" onClick={onBack}>
            ← Back to Subcategory Select
        </button>
      </nav>

      {loading && <p className="text-center mt-10">Loading...</p>}

      {!loading && taskCategories.length === 0 && (
        <p className="text-center mt-10">No task categories found.</p>
      )}

      {!loading && taskCategories.length > 0 && (
      <div className="flex flex-wrap justify-evenly w-[80vw] p-4">
          {taskCategories && taskCategories.length > 0 ? (
          taskCategories
            .filter((tcat) => (tcat.task_count ? tcat.task_count > 0 : true))
            .map((tcat) => (
              <button
                key={tcat.id}
                type="button"
                onClick={() => onSelectTaskCategory(tcat)}
                className="p-6 m-4 rounded-lg text-xl font-semibold
                          bg-base-100 shadow-sm border border-primary/40
                          hover:bg-primary hover:text-white transition-all"
              >
                <div>{tcat.name}</div>
                <div className="text-sm opacity-70 mt-1">
                  {selectedAsset?.asset_type_id && tcat.task_count
                    ? `${tcat.task_count} suggested tasks`
                    : null}
                </div>
              </button>
            ))
        ) : (
            <div className="text-center text-gray-500 text-lg mt-8">
              No task categories available
            </div>
          )}
      </div>
    )}
    </div>
  );
};

export default TaskCategoryList;
