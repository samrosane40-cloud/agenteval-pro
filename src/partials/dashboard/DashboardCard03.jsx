import React from 'react';

function DashboardCard03() {
  return (
    <div className="flex flex-col col-span-full sm:col-span-6 xl:col-span-2 bg-white dark:bg-gray-800 shadow-xs rounded-xl">
      <div className="px-5 py-5">
        <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase mb-1">平均响应时间</div>
        <div className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">1.8s</div>
        <div className="text-xs font-medium text-green-700 dark:text-green-400 px-2 py-0.5 bg-green-500/20 rounded-full inline-block">较上周 -0.3s</div>
      </div>
    </div>
  );
}

export default DashboardCard03;
