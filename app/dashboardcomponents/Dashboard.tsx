import React from 'react';
import WorkOrdersChart from './Charts/WorkOrders';
import AssetsChart from './Charts/Assets';
import OverdueTasksChart from './Charts/Overduetasks';
import CompletedTasksChart from './Charts/CompletedTasks';
import { User,Asset, Task, Schedule } from '../utlis/interfaces';


interface MobileDashboardProps {
    user: User;
    assets: Asset[];
    tasks: Task[];
    schedules: Schedule[];
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div className="bg-base-100 rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4 text-primary">{title}</h2>
            <div className="relative w-full h-[250px]">{children}</div>
        </div>
    );
}



export default function DashboardPage({ user, assets, tasks, schedules }: MobileDashboardProps) {
    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard color="primary" title="Total Assets" value={(assets?.length ?? 0).toString()} />
                <StatCard color="secondary" title="Total Tasks" value={tasks?.filter(task => task.status === 'active').length.toString()} />
                <StatCard color="accent" title="Total Schedules" value={(schedules?.length ?? 0).toString()} />
                <StatCard color="neutral" title="Total Completed Tasks" value={user.completed_tasks.toString()} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ChartCard title="Overall Task Completion Rate">
                    <WorkOrdersChart totalTasks={user.total_tasks} completedTasks={user.completed_tasks} />
                </ChartCard>

                <ChartCard title="Assets by Category">
                    <AssetsChart assets={assets} />
                </ChartCard>

                <ChartCard title="Assets with Overdue Tasks">
                    <OverdueTasksChart />
                </ChartCard>

                <ChartCard title="Task Completion Trend">
                    <CompletedTasksChart />
                </ChartCard>
            </div>
        </>
    );
}

function StatCard({
    color,
    title,
    value,
}: {
    color: string;
    title: string;
    value: string;
}) {
    return (
        <div className={`bg-${color}/10 p-4 rounded-xl shadow`}>
            <h3 className={`text-sm font-semibold text-${color}`}>{title}</h3>
            <p className={`text-2xl font-bold mt-1 text-${color}-content`}>{value}</p>
        </div>
    );
}