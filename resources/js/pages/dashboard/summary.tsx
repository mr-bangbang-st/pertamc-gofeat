import { BarChart } from '@/components/charts/bar-chart';
import { PieChart } from '@/components/charts/pie-chart';
import { Head } from '@inertiajs/react';

interface DashboardProps {
    statusProyekData: {
        labels: string[];
        datasets: {
            label: string;
            data: number[];
            backgroundColor?: string[];
        }[];
    };
    statusProyekPieData: {
        labels: string[];
        datasets: {
            label: string;
            data: number[];
            backgroundColor?: string[];
        }[];
    };
     statusBOAData: {
        labels: string[];
        datasets: {
            label: string;
            data: number[];
            backgroundColor?: string[];
        }[];
    };
    statusPieBOAData: {
        labels: string[];
        datasets: {
            label: string;
            data: number[];
            backgroundColor?: string[];
        }[];
    };
     statusBehindData: {
        labels: string[];
        datasets: {
            label: string;
            data: number[];
            backgroundColor?: string[];
        }[];
    };
    statusPieBehindData: {
        labels: string[];
        datasets: {
            label: string;
            data: number[];
            backgroundColor?: string[];
        }[];
    };
}

export default function DashboardMain({ 
    statusProyekData,statusProyekPieData,
    statusBOAData,statusPieBOAData,
    statusBehindData,statusPieBehindData  
    }: DashboardProps) {
    return (
        <>
            <Head title="Dashboard Summary" />

            <div className="space-y-6 p-6">
                <h1 className="text-2xl font-bold">Dashboard Summary</h1>

                {/* Grid 10 Kolom: Kiri 70% (col-span-7), Kanan 30% (col-span-3) */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-10">
                    {/* Kiri: 70% */}
                    <div className="rounded-xl border bg-card p-6 shadow-sm lg:col-span-7">
                        <BarChart
                            title="Status Proyek"
                            labels={statusProyekData.labels}
                            datasets={statusProyekData.datasets}
                            stacked={true}
                            showLegend={true}
                        />
                    </div>

                    {/* Kanan: 30% */}
                    <div className="rounded-xl border bg-card p-6 shadow-sm lg:col-span-3">
                        <PieChart
                            title="Status Proyek"
                            labels={statusProyekPieData.labels}
                            datasets={statusProyekPieData.datasets}
                            variant="doughnut"
                            showLegend={true}
                            //legendPosition="bottom"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-10">
                    {/* Kiri: 70% */}
                    <div className="rounded-xl border bg-card p-6 shadow-sm lg:col-span-7">
                        <BarChart
                            title="Status Progres"
                            labels={statusBOAData.labels}
                            datasets={statusBOAData.datasets}
                            stacked={true}
                            showLegend={true}
                        />
                    </div>

                    {/* Kanan: 30% */}
                    <div className="rounded-xl border bg-card p-6 shadow-sm lg:col-span-3">
                        <PieChart
                            title="Status On track"
                            labels={statusPieBOAData.labels}
                            datasets={statusPieBOAData.datasets}
                            variant="doughnut"
                            showLegend={true}
                            //legendPosition="bottom"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-10">
                    {/* Kiri: 70% */}
                    <div className="rounded-xl border bg-card p-6 shadow-sm lg:col-span-7">
                        <BarChart
                            title="Status Behind"
                            labels={statusBehindData.labels}
                            datasets={statusBehindData.datasets}
                            stacked={true}
                            showLegend={true}
                        />
                    </div>

                    {/* Kanan: 30% */}
                    <div className="rounded-xl border bg-card p-6 shadow-sm lg:col-span-3">
                        <PieChart
                            title="Status Behind"
                            labels={statusPieBehindData.labels}
                            datasets={statusPieBehindData.datasets}
                            variant="doughnut"
                            showLegend={true}
                            //legendPosition="bottom"
                        />
                    </div>
                </div>
            </div>
        </>
    );
}
