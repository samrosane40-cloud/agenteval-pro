import React from 'react';
import LineChart from '../../charts/LineChart02';
import { getCssVariable } from '../../utils/Utils';

function DashboardCard09() {
  const chartData = {
    labels: ['5/22', '5/23', '5/24', '5/25', '5/26', '5/27', '5/28'],
    datasets: [
      {
        label: '幻觉率',
        data: [8.5, 8.1, 7.6, 7.4, 7.0, 6.9, 6.8],
        borderColor: getCssVariable('--color-red-500'),
        fill: false,
        borderWidth: 2,
        pointRadius: 3,
        pointHoverRadius: 4,
        pointBackgroundColor: getCssVariable('--color-red-500'),
        pointHoverBackgroundColor: getCssVariable('--color-red-500'),
        pointBorderWidth: 0,
        pointHoverBorderWidth: 0,
        tension: 0.3,
      },
    ],
  };

  return (
    <div className="flex flex-col col-span-full sm:col-span-6 xl:col-span-4 bg-white dark:bg-gray-800 shadow-xs rounded-xl">
      <header className="px-5 py-4 border-b border-gray-100 dark:border-gray-700/60">
        <h2 className="font-semibold text-gray-800 dark:text-gray-100">幻觉率趋势</h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">最近 7 天</p>
      </header>
      <LineChart data={chartData} width={389} height={200} />
    </div>
  );
}

export default DashboardCard09;
