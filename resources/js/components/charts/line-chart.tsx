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
    showLegend
    }: LineChartProps) {
    const options: ChartOptions<'line'> = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: showLegend,
                      position: 'bottom'
                    },
            title: { display: true, text: title },
        },
    };

    return (
        <div className="h-[320px] w-full">
            <Line options={options} data={{ labels, datasets }} />
        </div>
    );
}
