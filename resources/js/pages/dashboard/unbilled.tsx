import { BarChart } from '@/components/charts/bar-chart';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';

interface DashboardProps {
    unbilledBlnData: {
        labels: string[];
        datasets: {
            label: string;
            data: number[];
            backgroundColor?: string | string[];
        }[];
    };
     unbilledUnitData: {
        labels: string[];
        datasets: {
            label: string;
            data: number[];
            backgroundColor?: string | string[];
        }[];
    };
}

export default function DashboardMain({ unbilledBlnData,unbilledUnitData }: DashboardProps) {
    return (
        <>
            <Head title="Dashboard Unbilled" />

            <div className="p-6 space-y-6">
                <h1 className="text-2xl font-bold">Dashboard Unbilled</h1>

                <div className="rounded-xl border bg-card p-6 shadow-sm">
                    <BarChart
                        title="Unbilled Termin vs Non Termin"
                        labels={unbilledBlnData.labels}
                        datasets={unbilledBlnData.datasets}
                        showLegend={true}
                        stacked={true}
                    />
                </div>
                <div className="rounded-xl border bg-card p-6 shadow-sm">
                    <BarChart
                        title="Unbilled Termin vs Non Termin"
                        labels={unbilledUnitData.labels}
                        datasets={unbilledUnitData.datasets}
                        showLegend={true}
                        stacked={true}
                    />
                </div>
            </div>
        </>
    );
}
