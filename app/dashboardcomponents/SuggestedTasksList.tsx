import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { SuggestedTask } from "@/app/utlis/interfaces";

interface SuggestedTasksListProps {
  taskCategoryId: number;
  assetTypeId: number | null;
  onSelectSuggestedTask: (suggestedTask: SuggestedTask | null) => void;
  onBack: () => void;
}

const SuggestedTasksList: React.FC<SuggestedTasksListProps> = ({ taskCategoryId, assetTypeId, onSelectSuggestedTask, onBack }) => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const [suggestedTasks, setSuggestedTasks] = useState<SuggestedTask[]>([]);
  const [customName, setCustomName] = useState("");       
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!taskCategoryId || assetTypeId === null) return;

    const fetchSuggestedTasks = async (assetTypeId: number, taskCategoryId: number) => {
        try {
            setLoading(true);
            const res = await fetch(
            `${baseUrl}/api/suggested_tasks/by-asset-type/${assetTypeId}/task-category/${taskCategoryId}`,
            { credentials: "include" }
            );
            if (!res.ok) throw new Error("Failed to fetch suggested tasks");

            const data: SuggestedTask[] = await res.json();
            setSuggestedTasks(data);
        } catch (err) {
            toast.error("Failed to load suggested tasks");
        } finally {
            setLoading(false);
        }
    };

    fetchSuggestedTasks(assetTypeId , taskCategoryId); 
  }, [baseUrl, taskCategoryId, assetTypeId]);

  
    const handleCustomSelect = () => {
    if (!customName.trim()) return;

    const customTask: SuggestedTask = {
        name: customName.trim(),
        task_category_id: taskCategoryId,
    };

    onSelectSuggestedTask(customTask);

    // Clear inputs
    setCustomName("");
    };

  return (
    <div className="w-full">
        <h2 className="text-start text-3xl font-extrabold text-primary uppercase tracking-tight mb-12 mt-10">
            Select Suggested Tasks
        </h2>

        <nav className="navbar flex justify-end px-6">
            <button className="btn btn-sm btn-ghost" onClick={onBack}>
                ← Back to Task Category Select
            </button>
        </nav>

        <div className="flex flex-col w-[80vw] p-4 gap-3">
            {suggestedTasks.length > 0 ? (
                suggestedTasks.map((task) => (
                <div
                    key={task.id}
                    onClick={() => onSelectSuggestedTask(task)}
                    className="p-4 rounded-lg bg-base-100 shadow-sm border border-primary/40 flex flex-col cursor-pointer gap-3"
                >
                    <div className="font-semibold text-lg flex items-center gap-3">
                        <p className="uppercase fw-bold text-primary">Maintenance:</p>
                        <span className="Capitalize">{task.name}</span>
                    </div>
                    {task.standard_value && (
                    <div className="flex items-center gap-3 opacity-70 text-lg">
                        <p className="fw-bold capitalize text-secondary">Standard Value:</p>
                        <span className="capitalize">{task.standard_value} {task.unit ?? ""}</span>
                    </div>
                    )}

                    {task.remarks && (
                    <div className="flex items-center gap-3 text-sm italic opacity-60 mt-1">
                        <p className="fw-bold capitalize text-primary">Remarks:</p>
                        <span className="capitalize">{task.remarks}</span>
                    </div>
                    )}
                </div>
                ))
            ) : (
                <p className="text-center py-4">{loading ? "Loading suggested tasks..." : "No suggested tasks found."}</p>
            )}
        </div>
        <div className="divider">OR</div>
        {/* Custom asset type input */}
        <div className="flex items-center gap-2 mt-2 w-full justify-center flex-wrap">
            <input
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="Custom Maintenance"
                className="p-2 border border-gray-300 rounded-md m-2"
            />
            <button
                type="button"
                className="btn btn-primary m-2"
                onClick={handleCustomSelect}
            >
                Add
            </button>
        </div>
    </div>
  );
};

export default SuggestedTasksList;
