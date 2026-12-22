'use client';
import { money } from '../lib/currency';
import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  TooltipItem,
} from 'chart.js';
import { Record } from '@/types/Records';

// Register chart.js modules
ChartJS.register(ArcElement, Tooltip, Legend);

const DoughnutChart = ({ records }: { records: Record[] }) => {
  // Group amounts by category
  const categoryTotals: { [key: string]: number } = {};

  records.forEach((record) => {
    if (!categoryTotals[record.category]) {
      categoryTotals[record.category] = 0;
    }
    categoryTotals[record.category] += record.amount;
  });

  const data = {
    labels: Object.keys(categoryTotals),
    datasets: [
      {
        label: 'Expenses by Category',
        data: Object.values(categoryTotals),
        backgroundColor: [
          '#f87171', // red
          '#60a5fa', // blue
          '#34d399', // green
          '#fbbf24', // yellow
          '#a78bfa', // purple
          '#f472b6', // pink
          '#38bdf8', // sky
          '#fb923c', // orange
        ],
        borderColor: '#fff',
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: 'lightgray', // dark gray for light mode
        },
      },
      tooltip: {
        callbacks: {
          label: (tooltipItem: TooltipItem<'doughnut'>) => {
            const value = tooltipItem.raw as number;
            return ` ${money(value)}`;
          },
        },
      },
    },
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <Doughnut data={data} options={options} />
    </div>
  );
};

export default DoughnutChart;
