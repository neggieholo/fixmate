import React from "react";
import Link from "next/link";
import { Asset } from "@/app/utlis/interfaces";
import { cookies } from "next/headers";

export const MobileAssets = async () => {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

    // Fetch assets from your Express API (SSR)
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get("connect.sid")?.value;
    const res = await fetch(`${baseUrl}/api/assets`, {
        headers: {
            cookie: sessionCookie ? `connect.sid=${sessionCookie}` : "",
        },
        cache: "no-store",
    });
    const data = await res.json();
    const assets: Asset[] = data.assets || [];
    const recentAssets = assets.slice(0, 3);

    // Count categories
    const categoryMap: Record<string, number> = {};
    assets.forEach((asset) => {
        const category = asset.category || "Uncategorized";
        categoryMap[category] = (categoryMap[category] || 0) + 1;
    });

    const topCategories = Object.entries(categoryMap)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 4);

    const colors = ["text-primary", "text-secondary", "text-accent", "text-neutral"];
    const coloredCategories = topCategories.map((cat, i) => ({
        ...cat,
        color: colors[i % colors.length],
    }));

    return (
        <section className="flex flex-col p-4 space-y-6 bg-base-200 min-h-screen pt-20">
            {/* Header */}
            <div className="flex flex-col gap-2 items-start">
                <h2 className="text-xl font-bold text-primary">Assets Overview</h2>
                <Link href="/home/addasset" className="btn btn-primary btn-sm w-full">
                    + Add Asset
                </Link>
            </div>

            {/* Recent Assets */}
            <div className="bg-base-100 rounded-xl shadow-md p-4">
                <div className="flex justify-between items-center mb-3">
                    <h3 className="text-lg font-semibold text-primary">Recent Assets</h3>
                    {assets.length > 0 && (
                        <Link href="/home/allassets" className="link link-primary text-sm font-semibold">
                            View all →
                        </Link>
                    )}
                </div>

                {recentAssets.length > 0 ? (
                    recentAssets.map((asset, i) => (
                        <div className="space-y-3" key={i}>
                            <div className="card bg-base-200 shadow-sm">
                                <div className="card-body py-3">
                                    <h4 className="font-bold text-sm">{asset.name}</h4>
                                    <p className="text-xs text-gray-500">{asset.category}</p>
                                    <p className="text-xs">{asset.location}</p>
                                    <p
                                        className={`text-xs font-semibold ${asset.status === "Active"
                                                ? "text-success"
                                                : asset.status === "Inactive"
                                                    ? "text-error"
                                                    : "text-warning"
                                            }`}
                                    >
                                        {asset.status}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-sm text-gray-500 py-4">No assets found</p>
                )}
            </div>

            {/* Categories Summary */}
            <div className="bg-base-100 rounded-xl shadow-md p-4">
                <div className="flex justify-between items-center mb-3">
                    <h3 className="text-lg font-semibold text-primary mb-3">Asset Categories</h3>
                    {assets.length > 0 && (
                        <Link href="/home/allassets" className="link link-primary text-sm font-semibold">
                            See all →
                        </Link>
                    )}
                </div>

                {coloredCategories.length > 0 ? (
                    <div className="grid grid-cols-2 gap-3 text-center">
                        {coloredCategories.map((cat, i) => (
                            <div key={i} className="bg-base-200 rounded-lg p-3">
                                <p className="text-xs text-gray-500">{cat.name}</p>
                                <p className={`font-bold ${cat.color}`}>{cat.count}</p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-sm text-gray-500 py-4">No asset categories</p>
                )}
            </div>

            {/* Upcoming Schedules */}
            <div className="bg-base-100 rounded-xl shadow-md p-4">
                <h3 className="text-lg font-semibold text-primary mb-3">Upcoming Schedules</h3>
                <ul className="divide-y divide-base-300 text-sm">
                    <li className="py-2 flex justify-between items-center">
                        <span>Water Pump #12</span>
                        <span className="badge badge-warning">Tomorrow</span>
                    </li>
                    <li className="py-2 flex justify-between items-center">
                        <span>Air Handler Unit</span>
                        <span className="badge badge-info">In 3 days</span>
                    </li>
                    <li className="py-2 flex justify-between items-center">
                        <span>Backup Generator</span>
                        <span className="badge badge-success">Next week</span>
                    </li>
                </ul>
            </div>
        </section>
    );
};

export default MobileAssets;
