"use client";

import React, { useEffect, useState } from "react";

interface Subcategory {
  id: number; // make id optional for custom subcategories
  name: string;
}

interface SubcategoryListProps {
  categoryId: number;
  onBack: () => void;
  onSelectSubcategory: (sub: Subcategory) => void;
  selectedSubcategory?: Subcategory;
}

const SubcategoryList: React.FC<SubcategoryListProps> = ({
  categoryId,
  onBack,
  onSelectSubcategory,
  selectedSubcategory,
}) => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!categoryId) return;

    const fetchSubcategories = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `${baseUrl}/api/asset_subcategories/by-category/${categoryId}`,
          { credentials: "include" }
        );
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();
        setSubcategories(data.subcategories || []);
      } catch (err) {
        console.error("Failed to fetch subcategories:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSubcategories();
  }, [categoryId, baseUrl]);

  return (
    <div className="w-full">
      <h2 className="text-start text-3xl font-extrabold text-primary uppercase tracking-tight mb-12 mt-10">
        Select a subcategory
      </h2>

      <nav className="navbar flex justify-end bg-none px-6">
        <div>
          <button className="btn btn-sm btn-ghost" onClick={onBack}>
            ← Back to Category Select
          </button>
        </div>
      </nav>

      <div className="flex flex-wrap justify-start w-[80vw] p-4 gap-4 overflow-x-auto custom-scrollbar">
        {subcategories.length > 0 ? (
          subcategories.map((sub) => (
            <button
              key={sub.id}
              type="button"
              onClick={() => onSelectSubcategory(sub)}
              className={`p-6 rounded-md text-2xl flex items-center justify-center transition-all ${
                selectedSubcategory?.id === sub.id
                  ? "bg-primary text-white scale-105"
                  : "bg-base-100 p-3 rounded-lg shadow-sm border border-primary/40 hover:bg-primary/50 hover:text-white"
              }`}
            >
              {sub.name}
            </button>
          ))
        ) : (
          <p>{loading ? "Loading..." : "No subcategories found."}</p>
        )}        
      </div>
    </div>
  );
};

export default SubcategoryList;
