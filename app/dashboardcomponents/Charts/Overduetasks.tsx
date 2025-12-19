'use client';

import { useEffect, useRef } from 'react';
import { Chart, BarController, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function OverdueTasksChart() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (!canvasRef.current) return;

        const chart = new Chart(canvasRef.current, {
            type: 'bar',
            data: {
                labels: ['Generator', 'HVAC', 'Boiler', 'Pump'],
                datasets: [
                    { label: 'Active Tasks', data: [5, 3, 4, 2], backgroundColor: '#3B82F6' },
                    { label: 'Overdue Tasks', data: [2, 1, 3, 1], backgroundColor: '#EF4444' },
                ],
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom' }, tooltip: { mode: 'index', intersect: false } },
                scales: { x: { stacked: true }, y: { stacked: true, beginAtZero: true } },
            },
        });

        return () => chart.destroy();
    }, []);

    return <canvas ref={canvasRef}></canvas>;
}
