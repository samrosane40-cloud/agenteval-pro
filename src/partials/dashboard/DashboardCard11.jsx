import React from 'react';

const errorTypes = [
  { name: '答非所问', count: 128, percent: 28.1 },
  { name: '信息编造', count: 102, percent: 22.4 },
  { name: '工具调用失败', count: 78, percent: 17.1 },
  { name: '知识引用错误', count: 62, percent: 13.6 },
  { name: '输出格式错误', count: 48, percent: 10.5 },
  { name: '多轮上下文丢失', count: 38, percent: 8.3 },
];

const barColors = [
  'bg-violet-500',
  'bg-violet-600',
  'bg-sky-500',
  'bg-sky-600',
  'bg-green-500',
  'bg-gray-400',
];

function DashboardCard11() {
  return (
    <div className="flex flex-col col-span-full xl:col-span-6 bg-white dark:bg-gray-800 shadow-xs rounded-xl">
      <header className="px-5 py-4 border-b border-gray-100 dark:border-gray-700/60">
        <h2 className="font-semibold text-gray-800 dark:text-gray-100">错误类型分布</h2>
      </header>
      <div className="px-5 py-4">
        <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">共 456 条错误记录</div>
        {errorTypes.map((item, index) => (
          <div key={item.name} className={index < errorTypes.length - 1 ? 'mb-4' : ''}>
            <div className="flex justify-between text-sm mb-1.5">
              <span className="font-medium text-gray-800 dark:text-gray-100">{item.name}</span>
              <span className="text-gray-500 dark:text-gray-400">{item.count} · {item.percent}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className={`${barColors[index]} h-2 rounded-full transition-all`}
                style={{ width: `${item.percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DashboardCard11;
