'use client';

import { useEffect, useRef } from 'react';
import {
    Chart,
    BarController,
    BarElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend,
} from 'chart.js';
import { Asset } from '@/app/utlis/interfaces';

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

interface AssetsChartProps {
    assets: Asset[];
}

export default function AssetsChart({ assets }: AssetsChartProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (!canvasRef.current || !Array.isArray(assets)) return;

        const categoryCounts: Record<string, number> = {};
        assets.forEach((a) => {
            const category = a.category || 'Uncategorized';
            categoryCounts[category] = (categoryCounts[category] || 0) + 1;
        });

        const labels = Object.keys(categoryCounts);
        const data = Object.values(categoryCounts);

        if ((canvasRef.current as any).chartInstance) {
            (canvasRef.current as any).chartInstance.destroy();
        }

        const chart = new Chart(canvasRef.current, {
            type: 'bar',
            data: {
                labels,
                datasets: [
                    {
                        label: 'Assets Count',
                        data,
                        backgroundColor: '#3B82F6',
                        borderRadius: 6,
                    },
                ],
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false, // allows filling container
                plugins: {
                    legend: { display: false },
                    tooltip: { mode: 'index', intersect: false },
                },
                scales: {
                    x: {
                        ticks: {
                            autoSkip: false,
                            maxRotation: 45,
                            minRotation: 45,
                        },
                    },
                    y: {
                        beginAtZero: true,
                        ticks: { precision: 0 },
                    },
                },
            },
        });

        (canvasRef.current as any).chartInstance = chart;

        return () => chart.destroy();
    }, [assets]);

    const categoryCount = new Set((assets || []).map((a) => a.category)).size;
    // const scrollable = categoryCount > 6;

    return (
        <div className="w-full h-full relative overflow-hidden">
            <div
                className="h-full overflow-x-auto overflow-y-auto"
                style={{
                    width: '100%',
                }}
            >
                <div
                    style={{
                        width:'100%',
                        height: '100%',
                    }}
                >
                    <canvas ref={canvasRef} className="w-full h-full"></canvas>
                </div>
            </div>
        </div>
    );
}
