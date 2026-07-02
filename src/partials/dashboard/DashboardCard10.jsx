import React from 'react';

const recentTasks = [
  { name: '客服 Agent - 售后政策测试', agent: '客服 Agent', samples: 120, passRate: '88.6%', status: '已完成', updatedAt: '2025-05-28 14:30' },
  { name: '简历优化 - 多场景测试', agent: '简历优化 Agent', samples: 100, passRate: '87.1%', status: '已完成', updatedAt: '2025-05-28 11:20' },
  { name: '音乐创作 - 风格一致性测试', agent: 'AI 音乐创作 Agent', samples: 80, passRate: '82.4%', status: '已完成', updatedAt: '2025-05-27 16:45' },
  { name: '翻译质量 - 专业术语测试', agent: '翻译阅读 Agent', samples: 150, passRate: '80.3%', status: '评测中', updatedAt: '2025-05-28 15:10' },
  { name: '数据分析 - 图表解读测试', agent: '数据分析 Agent', samples: 80, passRate: '78.6%', status: '未开始', updatedAt: '2025-05-28 09:00' },
];

const taskStatusStyles = {
  '已完成': 'bg-green-500/20 text-green-700 dark:text-green-400',
  '评测中': 'bg-violet-500/20 text-violet-700 dark:text-violet-400',
  '未开始': 'bg-gray-500/20 text-gray-600 dark:text-gray-400',
};

function DashboardCard10() {
  return (
    <div className="col-span-full bg-white dark:bg-gray-800 shadow-xs rounded-xl">
      <header className="px-5 py-4 border-b border-gray-100 dark:border-gray-700/60">
        <h2 className="font-semibold text-gray-800 dark:text-gray-100">最近评测任务</h2>
      </header>
      <div className="p-3">
        <div className="overflow-x-auto">
          <table className="table-auto w-full dark:text-gray-300">
            <thead className="text-xs uppercase text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-700/50 rounded-xs">
              <tr>
                <th className="p-2"><div className="font-semibold text-left">任务名称</div></th>
                <th className="p-2"><div className="font-semibold text-left">测试 Agent</div></th>
                <th className="p-2"><div className="font-semibold text-center">样本数量</div></th>
                <th className="p-2"><div className="font-semibold text-center">通过率</div></th>
                <th className="p-2"><div className="font-semibold text-center">状态</div></th>
                <th className="p-2"><div className="font-semibold text-right">更新时间</div></th>
              </tr>
            </thead>
            <tbody className="text-sm font-medium divide-y divide-gray-100 dark:divide-gray-700/60">
              {recentTasks.map((task) => (
                <tr key={task.name}>
                  <td className="p-2">
                    <div className="text-gray-800 dark:text-gray-100">{task.name}</div>
                  </td>
                  <td className="p-2">
                    <div className="text-gray-600 dark:text-gray-400">{task.agent}</div>
                  </td>
                  <td className="p-2">
                    <div className="text-center">{task.samples}</div>
                  </td>
                  <td className="p-2">
                    <div className="text-center text-green-500">{task.passRate}</div>
                  </td>
                  <td className="p-2">
                    <div className="text-center">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${taskStatusStyles[task.status]}`}>
                        {task.status}
                      </span>
                    </div>
                  </td>
                  <td className="p-2">
                    <div className="text-right text-gray-500 dark:text-gray-400 text-xs">{task.updatedAt}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default DashboardCard10;
