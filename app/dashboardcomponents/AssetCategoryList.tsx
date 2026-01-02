import React, { useEffect, useState } from 'react'
import { AssetCategory } from '../utlis/interfaces' 
import Link from 'next/link';


interface AssetCategoryListProps {
  categories?: AssetCategory[];
  selectedCategory?: AssetCategory;
  onSelectCategory: (category: AssetCategory) => void;
}



const AssetCategoryList = ({ selectedCategory, onSelectCategory }: AssetCategoryListProps) => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const [assetsCategories, setAssetsCategories] = useState<AssetCategory[]>([]); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${baseUrl}/api/asset_categories`, { credentials: "include" });
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();
        setAssetsCategories(data.categories);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, [baseUrl]);

  return (
    <div className="w-full">            
            <h2 className='text-start text-3xl font-extrabold text-primary uppercase tracking-tight mb-12 mt-10'>Select a category</h2>
            <nav className="navbar flex justify-end bg-none px-6">
                <div>
                    <Link href="/home/assets" className="btn btn-sm btn-ghost" >
                        ← Back to Assets
                    </Link>
                </div>
            </nav>
      {assetsCategories.length > 0 ? (
        <div className="flex flex-wrap justify-evenly w-[80vw] p-4 overflow-x-auto custom-scrollbar">
          {assetsCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`p-6 m-4 rounded-md text-2xl flex items-center justify-center transition-all ${
                selectedCategory?.id === cat.id
                  ? "bg-primary text-white scale-105"
                  : "bg-base-100 p-3 rounded-lg shadow-sm border border-primary/40 hover:bg-primary/50 hover:text-white"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      ) : (
        <p>{loading ? "Loading..." : "No categories found."}</p>
      )}
    </div>
  );
};



export default AssetCategoryList