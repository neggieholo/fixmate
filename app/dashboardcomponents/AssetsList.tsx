import React, { useEffect, useState } from 'react'
import { Asset } from '../utlis/interfaces';
import Link from 'next/link';


interface AssetListProps {
  selectedAsset?: Asset | null;
  onSelectAsset: (Asset: Asset) => void;
}



const AssetsList = ({ selectedAsset, onSelectAsset }: AssetListProps) => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const [assets, setAssets] = useState<Asset[]>([]); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${baseUrl}/api/assets`, { credentials: "include" });
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();
        console.log(data.assets);
        setAssets(data.assets);
      } catch (err) {
        console.error("Failed to fetch assets:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, [baseUrl]);

  return (
    <div className="w-full">            
            <h2 className='text-start text-3xl font-extrabold text-primary uppercase tracking-tight mb-12 mt-10'>Select an asset</h2>
            <nav className="navbar flex justify-end bg-none px-6">
                <div>
                    <Link href="/home/schedules" className="btn btn-sm btn-ghost" >
                        ← Back to Schedules
                    </Link>
                </div>
            </nav>
      {assets.length > 0 ? (
        <div className="flex flex-wrap justify-evenly w-[80vw] p-4 overflow-x-auto custom-scrollbar">
          {assets.map((ast) => (
            <button
              key={ast.id}
              type="button"
              onClick={() => onSelectAsset(ast)}
              className={`p-6 m-4 rounded-md text-2xl flex items-center justify-center transition-all ${
                selectedAsset?.id === ast.id
                  ? "bg-primary text-white scale-105"
                  : "bg-base-100 p-3 rounded-lg shadow-sm border border-primary/40 hover:bg-primary/50 hover:text-white"
              }`}
            >
              {ast.name}
            </button>
          ))}
        </div>
      ) : (
        <p>{loading ? "Loading..." : "No assets found."}</p>
      )}
    </div>
  );
};



export default AssetsList