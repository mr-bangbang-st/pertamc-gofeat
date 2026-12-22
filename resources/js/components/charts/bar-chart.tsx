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
    stacked?: boolean;
}

export function BarChart({ 
    title, 
    labels, 
    datasets,  
    showLegend = false,
    stacked=false

}: BarChartProps) {
    const options: ChartOptions<'bar'> = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { 
                 display: showLegend,
                 position: 'bottom' 
                },
            title: { display: true, text: title },
        },
        scales: {
            x: {
                stacked: stacked, 
            },
            y: {
                stacked: stacked, 
                beginAtZero: true,
            },
        },
    };

    return (
        <div className="h-[320px] w-full">
            <Bar options={options} data={{ labels, datasets }} />
        </div>
    );
}

