import {
    CategoryScale,
    Chart as ChartJS,
    ChartOptions,
    Filler,
    Legend,
    LinearScale,
    LineElement,
    PointElement,
    Title,
    Tooltip,
} from 'chart.js';
import { useMemo } from 'react';
import { Line } from 'react-chartjs-2';

// Registrasi modul khusus Line Chart (wajib di Chart.js v4)
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler,
);

interface LineChartProps {
    title: string;
    labels: string[];
    datasets: {
        label: string;
        data: number[];
        borderColor?: string | string[];
        backgroundColor?: string | string[];
        tension?: number;
        fill?: boolean;
    }[];
    showLegend?: boolean;
}

export function LineChart({
    title,
    labels,
    datasets,
    showLegend,
}: LineChartProps) {
    const chartData = useMemo(
        () => ({
            labels,
            datasets,
        }),
        [labels, datasets],
    );

    const options: ChartOptions<'line'> = useMemo(
        () => ({
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            elements: {
                point: {
                    radius: 5,
                    hoverRadius: 7,
                    borderWidth: 2,
                    hoverBorderWidth: 2,
                },
            },
            plugins: {
                legend: {
                    display: showLegend,
                    position: 'bottom',
                },
                title: {
                    display: true,
                    text: title,
                },
                tooltip: {
                    enabled: true,
                    backgroundColor: 'rgba(15, 23, 42, 0.92)',
                    titleColor: '#ffffff',
                    bodyColor: '#f8fafc',
                    footerColor: '#fbbf24', // Warna teks Deviasi Akumulasi (kuning emas)
                    borderColor: '#cbd5e1',
                    borderWidth: 1,
                    padding: 10,
                    callbacks: {
                        // Format angka RKAP & Revenue dengan pemisah ribuan Indonesia
                        label: (context) => {
                            const label = context.dataset.label || '';
                            const value = context.parsed.y;
                            if (value === null || value === undefined) return '';
                            return ` ${label}: ${value.toLocaleString('id-ID')}`;
                        },
                        // Tambahkan baris Deviasi Akumulasi di bagian bawah tooltip
                        footer: (tooltipItems) => {
                            // Hanya tampilkan jika kedua titik (RKAP & Revenue) ada di bulan tersebut
                            if (tooltipItems.length < 2) return '';

                            const rkapItem = tooltipItems.find(
                                (item) => item.dataset.label === 'RKAP',
                            );
                            const revItem = tooltipItems.find(
                                (item) => item.dataset.label === 'Revenue',
                            );

                            const rkapVal = rkapItem?.parsed.y;
                            const revVal = revItem?.parsed.y;

                            if (
                                rkapVal === null ||
                                rkapVal === undefined ||
                                revVal === null ||
                                revVal === undefined
                            ) {
                                return '';
                            }

                            const deviasi = revVal - rkapVal;
                            const tanda = deviasi > 0 ? '+' : '';
                            return `Deviasi : ${tanda}${deviasi.toLocaleString('id-ID')}`;
                        },
                    },
                },
            },
        }),
        [showLegend, title],
    );

    return (
        <div className="h-[320px] w-full">
            <Line options={options} data={chartData} />
        </div>
    );
}
