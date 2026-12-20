import {
    BarElement,
    CategoryScale,
    Chart as ChartJS,
    ChartOptions,
    Legend,
    LinearScale,
    Title,
    Tooltip,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';


// Registrasi modul Chart.js yang dibutuhkan (wajib di Chart.js v4)
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface BarChartProps {
    title: string;
    labels: string[];
    datasets: {
        label: string;
        data: number[];
        backgroundColor?: string | string[];
    }[];
    showLegend?: boolean;
}

export function BarChart({ title, labels, datasets,  showLegend = false }: BarChartProps) {
    const options: ChartOptions<'bar'> = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { 
                 display: showLegend,
                 position: 'top' 
                },
            title: { display: true, text: title },
        },
    };

    return (
        <div className="h-[320px] w-full">
            <Bar options={options} data={{ labels, datasets }} />
        </div>
    );
}

