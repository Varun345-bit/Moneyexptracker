'use client';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, TooltipItem } from 'chart.js';
import { Record } from '@/types/Records';
import { money } from '../lib/currency';

ChartJS.register(ArcElement, Tooltip);

const COLORS = [
  '#f87171', '#60a5fa', '#34d399', '#fbbf24',
  '#a78bfa', '#f472b6', '#38bdf8', '#fb923c',
];

const DoughnutChart = ({ records }: { records: Record[] }) => {
  const totals: { [key: string]: number } = {};
  records.forEach((r) => {
    totals[r.category] = (totals[r.category] || 0) + r.amount;
  });
  const labels = Object.keys(totals);

  const data = {
    labels,
    datasets: [
      {
        data: Object.values(totals),
        backgroundColor: COLORS,
        borderColor: '#fff',
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (item: TooltipItem<'doughnut'>) => ` ${money(item.raw as number)}`,
        },
      },
    },
  };

  return (
    <div className='w-full max-w-md mx-auto'>
      <div className='relative h-64 sm:h-72'>
        <Doughnut data={data} options={options} />
      </div>
      <ul className='mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm'>
        {labels.map((label, i) => (
          <li key={label} className='flex items-center gap-2'>
            <span
              className='h-3 w-3 rounded-full'
              style={{ backgroundColor: COLORS[i % COLORS.length] }}
            />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DoughnutChart;
