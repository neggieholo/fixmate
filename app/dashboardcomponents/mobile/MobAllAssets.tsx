'use client'

import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import assetsCategories from '@/app/utlis/AssetsCategory'
import { Asset } from '@/app/utlis/interfaces';

interface Props {
    assets: Asset[];
}


const MobAllAssets = ({ assets }: Props) => {
    const [search, setSearch] = useState("");
        const [category, setCategory] = useState("All Categories");
        
        const filteredAssets = useMemo(() => {
            return assets.filter(asset => {
                const matchSearch =
                    asset.name.toLowerCase().includes(search.toLowerCase()) ||
                    asset.location?.toLowerCase().includes(search.toLowerCase());
                const matchCategory =
                    category === "All Categories" || asset.category === category;
                return matchSearch && matchCategory;
            });
        }, [search, category, assets]);
    
    return (
        <section className="flex flex-col h-screen bg-base-200 pt-20">
            {/* Header (fixed area) */}
            <div className="p-4 space-y-4 bg-base-200 shrink-0">
                <div className="flex flex-col gap-2 items-start">
                    <h2 className="text-xl font-bold text-primary">Assets Overview</h2>
                    <Link href="/home/addasset" className="btn btn-primary btn-sm w-full">
                        + Add Asset
                    </Link>
                </div>

                <div className="flex flex-col gap-2">
                    <input
                        type="text"
                        placeholder="Search assets..."
                        className="input input-bordered w-full"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <select 
                        className="select select-bordered w-full"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option>All Categories</option>
                        {assetsCategories.map((category, i) => (
                            <option key={i}>{category}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Scrollable asset list */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
                <div className="bg-base-100 rounded-xl shadow-md p-4">
                    <div className="flex justify-between items-center mb-3">
                        <h3 className="text-lg font-semibold text-primary">All Assets</h3>
                    </div>

                    {filteredAssets.length === 0 ? (
                        <p className="text-center text-gray-500">No assets available.</p>
                    ) : (
                        filteredAssets.map((asset, i) => (
                            <div key={i} className="card bg-base-200 shadow-sm  mb-3">
                                <div className="card-body py-3">
                                    {asset.photo_url ? (
                                        <img
                                            src={asset.photo_url}
                                            alt={asset.name}
                                            className="w-full h-40 object-cover rounded-lg mb-3"
                                        />
                                    ) : (
                                        <div className="w-full h-40 bg-base-300 rounded-lg flex items-center justify-center text-sm text-gray-500 mb-3">
                                            No Image
                                        </div>
                                    )}

                                    <h4 className="font-bold text-sm text-primary uppercase">
                                        {asset.name}
                                    </h4>
                                    <p className="text-xs text-gray-500">{asset.category}</p>
                                    <p className="text-xs">Location: {asset.location}</p>
                                    <p
                                        className={`text-xs font-semibold ${asset.status === "active"
                                                ? "text-success"
                                                : asset.status === "inactive"
                                                    ? "text-error"
                                                    : "text-warning"
                                            }`}
                                    >
                                        {asset.status}
                                    </p>

                                    <Link
                                        href={`/home/viewasset/${asset.id}`}
                                        className="btn btn-sm btn-outline btn-primary mt-3 w-full"
                                    >
                                        View
                                    </Link>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer link */}
                <div className="text-center flex flex-col pb-4">
                    <Link
                        href="/home/assets"
                        className="link link-primary text-sm font-semibold"
                    >
                        ← Assets Overview
                    </Link>
                    <Link
                        href="/home/allassets"
                        className="link link-primary text-sm font-semibold"
                    >
                        ← All Assets
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default MobAllAssets