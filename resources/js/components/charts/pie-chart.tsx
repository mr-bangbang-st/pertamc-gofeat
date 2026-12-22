import {
    ArcElement,
    Chart as ChartJS,
    ChartOptions,
    Legend,
    Title,
    Tooltip,
} from 'chart.js';
import { Doughnut, Pie } from 'react-chartjs-2';

// Registrasi modul khusus Pie & Doughnut Chart (wajib di Chart.js v4)
ChartJS.register(ArcElement, Title, Tooltip, Legend);

interface PieChartProps {
    title: string;
    labels: string[];
    datasets: {
        label?: string;
        data: number[];
        backgroundColor?: string[];
        borderColor?: string | string[];
        borderWidth?: number;
    }[];
    variant?: 'pie' | 'doughnut'; // Default 'pie', bisa diubah ke 'doughnut'
    showLegend?: boolean;
    legendPosition?: 'top' | 'bottom' | 'left' | 'right';
}

export function PieChart({
    title,
    labels,
    datasets,
    variant = 'pie',
    showLegend = true,
    legendPosition = 'right',
}: PieChartProps) {
    const options: ChartOptions<'pie' | 'doughnut'> = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: showLegend,
                position: legendPosition,
            },
            title: {
                display: true,
                text: title,
            },
            tooltip: {
                callbacks: {
                    label: (context) => {
                        const label = context.label || '';
                        const value = Number(context.raw ?? 0);
                        const datasetData = context.dataset.data as number[];
                        const total = datasetData.reduce((acc, curr) => acc + Number(curr ?? 0), 0);
                        const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : '0';

                        return `${label}: ${value.toLocaleString('id-ID')} (${percentage}%)`;
                    },
                },
            },
        },
    };

    const chartData = { labels, datasets };

    return (
        <div className="h-[320px] w-full">
            {variant === 'doughnut' ? (
                <Doughnut options={options as ChartOptions<'doughnut'>} data={chartData} />
            ) : (
                <Pie options={options as ChartOptions<'pie'>} data={chartData} />
            )}
        </div>
    );
}
