"use client";

import React, { useEffect, useState } from "react";

interface AssetType {
  id?: number; // optional for custom types if needed
  name: string;
}

interface AssetTypeListProps {
  subcategoryId: number;
  onBack: () => void;
  onSelectAssetType: (assetType: AssetType) => void;
  selectedAssetType?: AssetType;
}

const AssetTypeList: React.FC<AssetTypeListProps> = ({
  subcategoryId,
  onBack,
  onSelectAssetType,
  selectedAssetType,
}) => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const [assetTypes, setAssetTypes] = useState<AssetType[]>([]);
  const [customName, setCustomName] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchAssetTypes = async () => {        
    if (!subcategoryId) return;
      try {
        setLoading(true);
        const res = await fetch(
          `${baseUrl}/api/asset_types/by-subcategory/${subcategoryId}`,
          { credentials: "include" }
        );
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();
        setAssetTypes(data.assetTypes || []);
      } catch (err) {
        console.error("Failed to fetch asset types:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAssetTypes();
  }, [subcategoryId, baseUrl]);

  const handleCustomSelect = () => {
    if (!customName.trim()) return;
    const customType: AssetType = { name: customName.trim() };
    onSelectAssetType(customType);
  };

  return (
    <div className="w-full">
      <h2 className="text-start text-3xl font-extrabold text-primary uppercase tracking-tight mb-12 mt-10">
        Select an Asset Type/Name
      </h2>

      <nav className="navbar flex justify-end bg-none px-6">
        <div>
          <button className="btn btn-sm btn-ghost" onClick={onBack}>
            ← Back to Subcategory Select
          </button>
        </div>
      </nav>

      <div className="flex flex-wrap justify-start w-[80vw] p-4 gap-4 overflow-x-auto custom-scrollbar">
        {assetTypes.length > 0 ? (
          assetTypes.map((type) => (
            <button
              key={type.id}
              type="button"
              onClick={() => onSelectAssetType(type)}
              className={`p-6 rounded-md text-2xl flex items-center justify-center transition-all ${
                selectedAssetType?.id === type.id
                  ? "bg-primary text-white scale-105"
                  : "bg-base-100 p-3 rounded-lg shadow-sm border border-primary/40 hover:bg-primary/50 hover:text-white"
              }`}
            >
              {type.name}
            </button>
          ))
        ) : (
          <p>{loading ? "Loading..." : "No asset types found"}</p>
        )}
      </div>

      <div className="divider">OR</div>
      {/* Custom asset type input */}
      <div className="flex items-center gap-2 mt-2 w-full justify-center">
        <input
          type="text"
          value={customName}
          onChange={(e) => setCustomName(e.target.value)}
          placeholder="Add custom asset type"
          className="p-2 border border-gray-300 rounded-md m-4"
        />
        <button type="button" className="btn btn-primary" onClick={handleCustomSelect}>
          Add
        </button>
      </div>
    </div>
  );
};

export default AssetTypeList;
