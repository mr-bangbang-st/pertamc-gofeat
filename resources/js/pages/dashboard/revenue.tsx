import { BarChart } from '@/components/charts/bar-chart';
import { LineChart } from '@/components/charts/line-chart';
import { Head } from '@inertiajs/react';
import { useMemo } from 'react';

interface DashboardProps {
    rkapVsRevenueData: {
        labels: string[];
        datasets: {
            label: string;
            data: number[];
            backgroundColor?: string | string[];
        }[];
    };
    rkapVsRevenueDataYTD: {
        labels: string[];
        datasets: {
            label: string;
            data: number[];
            backgroundColor?: string | string[];
        }[];
    };
    rkapVsRevenueDataCM: {
        labels: string[];
        datasets: {
            label: string;
            data: number[];
            backgroundColor?: string | string[];
        }[];
    };
    rkapVsRevenueDataLM: {
        labels: string[];
        datasets: {
            label: string;
            data: number[];
            backgroundColor?: string | string[];
        }[];
    };
}

export default function DashboardMain({
    rkapVsRevenueData,
    rkapVsRevenueDataYTD,
    rkapVsRevenueDataCM,
    rkapVsRevenueDataLM,
}: DashboardProps) {
    // Data dari backend sudah berbentuk KUMULATIF (Akumulasi)
    const tableSummary = useMemo(() => {
        const months = rkapVsRevenueData.labels || [];
        const rkapAkumulasiRaw = rkapVsRevenueData.datasets[0]?.data || [];
        const revAkumulasiRaw = rkapVsRevenueData.datasets[1]?.data || [];

        const lastRevIndex = revAkumulasiRaw.length - 1;

        const rkapBulanan: number[] = [];
        const rkapAkumulasi: number[] = [];
        const revBulanan: (number | null)[] = [];
        const revAkumulasi: (number | null)[] = [];
        const deviasiBulanan: (number | null)[] = [];
        const deviasiAkumulasi: (number | null)[] = [];

        months.forEach((_, idx) => {
            // 1. RKAP Akumulasi & Bulanan (Jan - Dec)
            const curRkapAkum = Number(rkapAkumulasiRaw[idx] ?? 0);
            const prevRkapAkum = idx > 0 ? Number(rkapAkumulasiRaw[idx - 1] ?? 0) : 0;
            const curRkapBln = idx === 0 ? curRkapAkum : curRkapAkum - prevRkapAkum;

            rkapAkumulasi.push(curRkapAkum);
            rkapBulanan.push(curRkapBln);

            // 2. Cek apakah bulan ini masih memiliki data Revenue
            const hasRevenue =
                idx <= lastRevIndex &&
                revAkumulasiRaw[idx] !== undefined &&
                revAkumulasiRaw[idx] !== null;

            if (!hasRevenue) {
                revBulanan.push(null);
                revAkumulasi.push(null);
                deviasiBulanan.push(null);
                deviasiAkumulasi.push(null);
            } else {
                const curRevAkum = Number(revAkumulasiRaw[idx]);
                const prevRevAkum = idx > 0 ? Number(revAkumulasiRaw[idx - 1] ?? 0) : 0;
                const curRevBln = idx === 0 ? curRevAkum : curRevAkum - prevRevAkum;

                revAkumulasi.push(curRevAkum);
                revBulanan.push(curRevBln);
                deviasiBulanan.push(curRevBln - curRkapBln);
                deviasiAkumulasi.push(curRevAkum - curRkapAkum);
            }
        });

        return {
            months,
            rows: [
                { label: 'RKAP Bulanan', values: rkapBulanan, isDeviation: false },
                { label: 'RKAP Akumulasi', values: rkapAkumulasi, isDeviation: false, isHighlight: true },
                { label: 'Revenue Bulanan', values: revBulanan, isDeviation: false },
                { label: 'Revenue Akumulasi', values: revAkumulasi, isDeviation: false, isHighlight: true },
                { label: 'Deviasi Bulanan', values: deviasiBulanan, isDeviation: true },
                { label: 'Deviasi Akumulasi', values: deviasiAkumulasi, isDeviation: true, isHighlight: true },
            ],
        };
    }, [rkapVsRevenueData]);

    const formatNumber = (val: number | null) => {
        if (val === null) return '-';
        return val.toLocaleString('id-ID');
    };

    return (
        <>
            <Head title="Dashboard Revenue" />

            <div className="flex flex-1 flex-col gap-4 rounded-xl p-4">
                {/* Card LineChart + Tabel Rincian */}
                <div className="rounded-xl border border-sidebar-border/70 bg-card p-4 shadow-sm dark:border-sidebar-border">
                    <LineChart
                        title="RKAP vs Revenue"
                        labels={rkapVsRevenueData.labels}
                        datasets={rkapVsRevenueData.datasets}
                        showLegend={true}
                    />

                    {/* Small Table Rincian Jan - Des */}
                    <div className="mt-4 overflow-x-auto rounded-lg border border-sidebar-border/70 dark:border-sidebar-border">
                        <table className="w-full border-collapse text-xs">
                            <thead>
                                <tr className="border-b bg-muted/60 text-muted-foreground">
                                    <th className="sticky left-0 z-10 bg-muted/95 px-3 py-2 text-left font-semibold whitespace-nowrap">
                                        Keterangan
                                    </th>
                                    {tableSummary.months.map((month, idx) => (
                                        <th
                                            key={idx}
                                            className="px-2.5 py-2 text-right font-semibold whitespace-nowrap"
                                        >
                                            {month}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-sidebar-border/50">
                                {tableSummary.rows.map((row) => (
                                    <tr
                                        key={row.label}
                                        className={
                                            row.isHighlight
                                                ? 'bg-muted/30 font-semibold'
                                                : 'hover:bg-muted/20'
                                        }
                                    >
                                        <td className="sticky left-0 z-10 bg-card px-3 py-1.5 text-left font-medium whitespace-nowrap">
                                            {row.label}
                                        </td>
                                        {row.values.map((val, idx) => {
                                            const colorClass =
                                                row.isDeviation && val !== null
                                                    ? val < 0
                                                        ? 'text-red-600 dark:text-red-400'
                                                        : val > 0
                                                          ? 'text-emerald-600 dark:text-emerald-400'
                                                          : ''
                                                    : '';

                                            return (
                                                <td
                                                    key={idx}
                                                    className={`px-2.5 py-1.5 text-right tabular-nums whitespace-nowrap ${colorClass}`}
                                                >
                                                    {formatNumber(val)}
                                                </td>
                                            );
                                        })}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Grid 3 Bar Chart */}
                <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                    <div className="rounded-xl border border-sidebar-border/70 bg-card p-4 shadow-sm dark:border-sidebar-border">
                        <BarChart
                            title="RKAP (YTD) vs Revenue (YTD)"
                            labels={rkapVsRevenueDataYTD.labels}
                            datasets={rkapVsRevenueDataYTD.datasets}
                        />
                    </div>
                    <div className="rounded-xl border border-sidebar-border/70 bg-card p-4 shadow-sm dark:border-sidebar-border">
                        <BarChart
                            title="RKAP (CM) vs Revenue (CM)"
                            labels={rkapVsRevenueDataCM.labels}
                            datasets={rkapVsRevenueDataCM.datasets}
                        />
                    </div>
                    <div className="rounded-xl border border-sidebar-border/70 bg-card p-4 shadow-sm dark:border-sidebar-border">
                        <BarChart
                            title="Revenue (LM) vs Revenue (CM)"
                            labels={rkapVsRevenueDataLM.labels}
                            datasets={rkapVsRevenueDataLM.datasets}
                        />
                    </div>
                </div>
            </div>
        </>
    );
}
