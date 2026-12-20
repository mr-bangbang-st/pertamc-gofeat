import { BarChart } from '@/components/charts/bar-chart';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';

interface DashboardProps {
    chartData: {
        labels: string[];
        datasets: {
            label: string;
            data: number[];
            backgroundColor?: string | string[];
        }[];
    };
}

export default function DashboardMain({ chartData }: DashboardProps) {
    return (
        <>
            <Head title="Dashboard Unbilled" />

            <div className="p-6 space-y-6">
                <h1 className="text-2xl font-bold">Dashboard Unbilled</h1>

                <div className="rounded-xl border bg-card p-6 shadow-sm">
                    <BarChart
                        title="Perbandingan Target vs Realisasi"
                        labels={chartData.labels}
                        datasets={chartData.datasets}
                    />
                </div>
            </div>
        </>
    );
}
