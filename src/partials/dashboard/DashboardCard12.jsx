import React from 'react';

const riskLevels = [
  { name: '高风险', count: 78, percent: 17.1, badgeClass: 'bg-red-500/20 text-red-700 dark:text-red-400', barClass: 'bg-red-500' },
  { name: '中风险', count: 156, percent: 34.2, badgeClass: 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400', barClass: 'bg-yellow-500' },
  { name: '低风险', count: 222, percent: 48.7, badgeClass: 'bg-green-500/20 text-green-700 dark:text-green-400', barClass: 'bg-green-500' },
];

function DashboardCard12() {
  return (
    <div className="flex flex-col col-span-full xl:col-span-6 bg-white dark:bg-gray-800 shadow-xs rounded-xl">
      <header className="px-5 py-4 border-b border-gray-100 dark:border-gray-700/60">
        <h2 className="font-semibold text-gray-800 dark:text-gray-100">风险等级分布</h2>
      </header>
      <div className="px-5 py-4 space-y-4">
        {riskLevels.map((item) => (
          <div key={item.name} className="bg-gray-50 dark:bg-gray-900/30 rounded-lg p-4">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${item.badgeClass}`}>{item.name}</span>
              <span className="text-gray-500 dark:text-gray-400">{item.count} · {item.percent}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className={`${item.barClass} h-2 rounded-full`}
                style={{ width: `${item.percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DashboardCard12;
