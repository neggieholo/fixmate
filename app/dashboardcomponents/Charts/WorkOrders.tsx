'use client'

import { useEffect, useRef } from "react";
import { Chart, DoughnutController, ArcElement, Tooltip, Legend } from "chart.js";

Chart.register(DoughnutController, ArcElement, Tooltip, Legend);

export default function CompletionRateChart({ totalTasks, completedTasks }: { totalTasks: number; completedTasks: number }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (!canvasRef.current) return;

        const remaining = totalTasks - completedTasks;
        const chart = new Chart(canvasRef.current, {
            type: "doughnut",
            data: {
                labels: ["Completed", "Remaining"],
                datasets: [
                    {
                        data: [completedTasks, remaining],
                        backgroundColor: ["#34D399", "#E5E7EB"], // green + gray
                    },
                ],
            },
            options: {
                cutout: "70%",
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: "bottom" },
                    tooltip: {
                        callbacks: {
                            label: (ctx) => {
                                const total = totalTasks;
                                const value = ctx.parsed;
                                const percent = ((value / total) * 100).toFixed(1);
                                return `${ctx.label}: ${value} (${percent}%)`;
                            },
                        },
                    },
                },
            },
        });

        return () => chart.destroy();
    }, [totalTasks, completedTasks]);

    const completionRate =
        totalTasks > 0 ? ((completedTasks / totalTasks) * 100).toFixed(1) : "0.0";

    return (
        <div className="relative h-64">
            <canvas ref={canvasRef}></canvas>
            <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-2xl font-bold text-primary">{completionRate}%</p>
            </div>
        </div>
    );
}
