import React from "react";
import Link from "next/link";
import { Asset } from "../utlis/interfaces";
import { cookies } from "next/headers";

export default async function Assets() {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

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
        <section>
            {/* Header Bar */}
            <div className="flex justify-between items-center flex-wrap gap-3">
                <h2 className="text-2xl font-bold text-primary">Assets Overview</h2>
                <div className="flex items-center gap-3">
                    <Link href="/home/addasset" className="btn btn-primary">
                        + Add Asset
                    </Link>
                </div>
            </div>

            {/* Recent Assets */}
            <div className="bg-base-200 rounded-xl shadow-lg p-6 mt-4">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-primary">Recent Assets</h2>
                    {assets.length > 0 && (
                        <Link
                            href="/home/allassets"
                            className="link link-primary text-sm font-semibold"
                        >
                            View all →
                        </Link>
                    )}
                </div>

                {recentAssets.length > 0 ? (
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {recentAssets.map((asset, i) => (
                            <div key={i} className="card bg-base-100 shadow-sm">
                                <div className="card-body">
                                    <h3 className="card-title text-sm font-bold">{asset.name.toUpperCase()}</h3>
                                    <p className="text-xs text-gray-500">{asset.category}</p>
                                    <p className="text-xs">Location: {asset.location}</p>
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
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-sm text-gray-500 py-4">No assets found</p>
                )}
            </div>

            {/* Asset Categories */}
            <div className="bg-base-200 rounded-xl shadow-lg p-6 mt-4">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-primary">Asset Categories</h2>
                    {assets.length > 0 && (
                        <Link
                            href="/home/allassets"
                            className="link link-primary text-sm font-semibold"
                        >
                            See all →
                        </Link>
                    )}
                </div>

                {coloredCategories.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {coloredCategories.map((cat, i) => (
                            <div key={i} className="stat bg-base-100 rounded-lg shadow-sm p-4">
                                <div className="stat-title text-xs">{cat.name}</div>
                                <div className={`stat-value ${cat.color}`}>{cat.count}</div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-sm text-gray-500 py-4">No asset categories</p>
                )}
            </div>

            {/* Scheduled Assets */}
            <div className="bg-base-200 rounded-xl shadow-lg p-6 mt-4">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-primary">
                        Assets with Upcoming Schedules
                    </h2>
                    <Link
                        href="/schedules"
                        className="link link-primary text-sm font-semibold"
                    >
                        View all →
                    </Link>
                </div>

                <ul className="divide-y divide-base-300">
                    {[
                        { name: "Water Pump #12", time: "Tomorrow", badge: "badge-warning" },
                        { name: "Air Handler Unit", time: "In 3 days", badge: "badge-info" },
                        { name: "Backup Generator", time: "Next week", badge: "badge-success" },
                    ].map((item, i) => (
                        <li key={i} className="py-2 flex justify-between items-center text-sm">
                            <span className="font-semibold">{item.name}</span>
                            <span className={`badge ${item.badge}`}>{item.time}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
