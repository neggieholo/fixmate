'use client'

import React, { useEffect, useMemo, useState } from 'react'
import assetsCategories from '../utlis/AssetsCategory'
import Link from "next/link";
import { Asset } from '../utlis/interfaces';

interface Props {
  assets: Asset[];
}

const AllAssets = ({ assets }: Props) => {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All Categories");

    useEffect(() => {
        console.log("🔍 Browser document.cookie:", document.cookie);
    }, [])
    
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
        <section className="">
            {/* Header Bar */}
            <div className="flex justify-between items-center flex-wrap gap-3 mb-6">
                <h2 className="text-2xl font-bold text-primary">All Assets</h2>
                <div className="flex items-center gap-3">
                    <input
                        type="text"
                        placeholder="Search assets..."
                        className="input input-bordered w-56"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <select
                        className="select select-bordered"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option>All Categories</option>
                        {assetsCategories.map((category, i) => (
                            <option key={i}>{category}</option>
                        ))}
                    </select>
                    <Link href="/home/addasset" className="btn btn-primary">
                        + Add Asset
                    </Link>
                </div>
            </div>

            {/* All Assets List */}
            <div className="bg-base-200 rounded-xl shadow-lg p-6">
                <nav className="navbar flex justify-end bg-none px-6">
                    <div>
                        <Link href="/home/assets" className="btn btn-sm btn-ghost">
                            ← Assets Overview
                        </Link>
                    </div>
                </nav>
                {filteredAssets.length === 0 ? (
                    <p className="text-center text-gray-500">No assets available.</p>
                ) : (
                    <ul className="space-y-4">
                        {filteredAssets.map((asset, i) => (
                            <li
                                key={i}
                                className="card bg-base-100 shadow-sm hover:shadow-md transition-shadow rounded-xl"
                            >
                                <div className="card-body flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                    {/* Left: Image + Info */}
                                    <div className="flex items-center gap-4">
                                        {asset.photo_url ? (
                                            <img
                                                src={asset.photo_url}
                                                alt={asset.name}
                                                className="w-20 h-20 object-cover rounded-lg border"
                                            />
                                        ) : (
                                            <div className="w-20 h-20 bg-base-300 rounded-lg flex items-center justify-center text-sm text-gray-500">
                                                No Image
                                            </div>
                                        )}

                                        <div>
                                            <h3 className="text-base font-bold text-primary">
                                                {asset.name.toUpperCase()}
                                            </h3>
                                            <p className="text-xs text-gray-500">{asset.category}</p>
                                            <p className="text-xs">Location: {asset.location}</p>
                                        </div>
                                    </div>

                                    {/* Right: Status + Actions */}
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                                        <span
                                            className={`badge ${asset.status === "active"
                                                ? "badge-success"
                                                : asset.status === "inactive"
                                                    ? "badge-error"
                                                    : "badge-warning"
                                                } badge-lg`}
                                        >
                                            {asset.status}
                                        </span>

                                        <Link
                                            href={`/home/viewasset/${asset.id}`}
                                            className="btn btn-sm btn-outline btn-primary"
                                        >
                                            View
                                        </Link>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    )
}

export default AllAssets;