import React from 'react';

const trendData = [
  { date: '5/22', successRate: '80.2%', hallucinationRate: '8.5%', responseTime: '2.2s' },
  { date: '5/23', successRate: '81.5%', hallucinationRate: '8.1%', responseTime: '2.1s' },
  { date: '5/24', successRate: '83.1%', hallucinationRate: '7.6%', responseTime: '2.0s' },
  { date: '5/25', successRate: '84.0%', hallucinationRate: '7.4%', responseTime: '1.9s' },
  { date: '5/26', successRate: '85.2%', hallucinationRate: '7.0%', responseTime: '1.9s' },
  { date: '5/27', successRate: '86.0%', hallucinationRate: '6.9%', responseTime: '1.8s' },
  { date: '5/28', successRate: '86.4%', hallucinationRate: '6.8%', responseTime: '1.8s' },
];

function DashboardCard08() {
  return (
    <div className="col-span-full bg-white dark:bg-gray-800 shadow-xs rounded-xl">
      <header className="px-5 py-4 border-b border-gray-100 dark:border-gray-700/60">
        <h2 className="font-semibold text-gray-800 dark:text-gray-100">指标趋势</h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">最近 7 天</p>
      </header>
      <div className="p-3 overflow-x-auto">
        <table className="table-auto w-full dark:text-gray-300">
          <thead className="text-xs uppercase text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-700/50 rounded-xs">
            <tr>
              <th className="p-2"><div className="font-semibold text-left">日期</div></th>
              <th className="p-2"><div className="font-semibold text-center">任务成功率</div></th>
              <th className="p-2"><div className="font-semibold text-center">幻觉率</div></th>
              <th className="p-2"><div className="font-semibold text-center">平均响应时间</div></th>
            </tr>
          </thead>
          <tbody className="text-sm font-medium divide-y divide-gray-100 dark:divide-gray-700/60">
            {trendData.map((row) => (
              <tr key={row.date}>
                <td className="p-2 text-gray-800 dark:text-gray-100">{row.date}</td>
                <td className="p-2 text-center text-green-500">{row.successRate}</td>
                <td className="p-2 text-center">{row.hallucinationRate}</td>
                <td className="p-2 text-center">{row.responseTime}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DashboardCard08;
