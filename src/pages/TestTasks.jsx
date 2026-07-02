import React, { useState } from 'react';

import Sidebar from '../partials/Sidebar';
import Header from '../partials/Header';

const stats = [
  { label: '测试任务总数', value: '18' },
  { label: '已完成任务', value: '12' },
  { label: '评测中任务', value: '3' },
  { label: '待开始任务', value: '3' },
];

const tasks = [
  { name: '客服 Agent - 售后政策测试', agent: '客服 Agent', taskType: '问答准确性测试', samples: 120, passRate: '88.6%', status: '已完成', updatedAt: '2025-05-28 14:30' },
  { name: '简历优化 - 多场景测试', agent: '简历优化 Agent', taskType: '输出质量测试', samples: 100, passRate: '87.1%', status: '已完成', updatedAt: '2025-05-28 11:20' },
  { name: '音乐创作 - 风格一致性测试', agent: 'AI 音乐创作 Agent', taskType: '风格一致性测试', samples: 80, passRate: '82.4%', status: '已完成', updatedAt: '2025-05-27 16:45' },
  { name: '翻译质量 - 专业术语测试', agent: '翻译阅读 Agent', taskType: '术语一致性测试', samples: 150, passRate: '80.3%', status: '评测中', updatedAt: '2025-05-28 15:10' },
  { name: '数据分析 - 图表解读测试', agent: '数据分析 Agent', taskType: '推理准确性测试', samples: 80, passRate: '78.6%', status: '未开始', updatedAt: '2025-05-28 09:00' },
];

const taskStatusStyles = {
  '已完成': 'bg-green-500/20 text-green-700 dark:text-green-400',
  '评测中': 'bg-violet-500/20 text-violet-700 dark:text-violet-400',
  '未开始': 'bg-gray-500/20 text-gray-600 dark:text-gray-400',
};

function TestTasks() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">

      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">

        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <main className="grow">
          <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">

            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl text-gray-800 dark:text-gray-100 font-bold">测试任务</h1>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-3xl">
                配置和查看不同 AI Agent 的评测任务，跟踪样本数量、任务类型、通过率和当前状态。
              </p>
            </div>

            <div className="grid grid-cols-12 gap-6 mb-6">
              {stats.map((item) => (
                <div key={item.label} className="flex flex-col col-span-full sm:col-span-6 xl:col-span-3 bg-white dark:bg-gray-800 shadow-xs rounded-xl">
                  <div className="px-5 py-5">
                    <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase mb-1">{item.label}</div>
                    <div className="text-3xl font-bold text-gray-800 dark:text-gray-100">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white dark:bg-gray-800 shadow-xs rounded-xl">
              <div className="p-3 overflow-x-auto">
                <table className="table-auto w-full dark:text-gray-300">
                  <thead className="text-xs uppercase text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-700/50 rounded-xs">
                    <tr>
                      <th className="p-2"><div className="font-semibold text-left">任务名称</div></th>
                      <th className="p-2"><div className="font-semibold text-left">测试 Agent</div></th>
                      <th className="p-2"><div className="font-semibold text-left">任务类型</div></th>
                      <th className="p-2"><div className="font-semibold text-center">样本数量</div></th>
                      <th className="p-2"><div className="font-semibold text-center">通过率</div></th>
                      <th className="p-2"><div className="font-semibold text-center">状态</div></th>
                      <th className="p-2"><div className="font-semibold text-right">更新时间</div></th>
                    </tr>
                  </thead>
                  <tbody className="text-sm font-medium divide-y divide-gray-100 dark:divide-gray-700/60">
                    {tasks.map((task) => (
                      <tr key={task.name}>
                        <td className="p-2">
                          <div className="text-gray-800 dark:text-gray-100">{task.name}</div>
                        </td>
                        <td className="p-2">
                          <div className="text-gray-600 dark:text-gray-400">{task.agent}</div>
                        </td>
                        <td className="p-2">
                          <div className="text-gray-600 dark:text-gray-400">{task.taskType}</div>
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
        </main>

      </div>
    </div>
  );
}

export default TestTasks;
