import React, { useState } from 'react';

import Sidebar from '../partials/Sidebar';
import Header from '../partials/Header';

const stats = [
  { label: '总测试样本', value: '530' },
  { label: '通过样本', value: '448' },
  { label: '失败样本', value: '82' },
  { label: '平均通过率', value: '84.5%' },
];

const results = [
  { task: '客服 Agent - 售后政策测试', agent: '客服 Agent', samples: 120, passed: 106, failed: 14, passRate: '88.6%', hallucinationRate: '5.2%', riskLevel: '低风险', status: '已完成' },
  { task: '简历优化 - 多场景测试', agent: '简历优化 Agent', samples: 100, passed: 87, failed: 13, passRate: '87.1%', hallucinationRate: '7.3%', riskLevel: '中风险', status: '已完成' },
  { task: '音乐创作 - 风格一致性测试', agent: 'AI 音乐创作 Agent', samples: 80, passed: 66, failed: 14, passRate: '82.4%', hallucinationRate: '6.1%', riskLevel: '中风险', status: '已完成' },
  { task: '翻译质量 - 专业术语测试', agent: '翻译阅读 Agent', samples: 150, passed: 120, failed: 30, passRate: '80.3%', hallucinationRate: '8.7%', riskLevel: '中风险', status: '评测中' },
  { task: '数据分析 - 图表解读测试', agent: '数据分析 Agent', samples: 80, passed: 63, failed: 17, passRate: '78.6%', hallucinationRate: '9.3%', riskLevel: '高风险', status: '未开始' },
];

const riskLevelStyles = {
  '低风险': 'bg-green-500/20 text-green-700 dark:text-green-400',
  '中风险': 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400',
  '高风险': 'bg-red-500/20 text-red-700 dark:text-red-400',
};

const evalStatusStyles = {
  '已完成': 'bg-green-500/20 text-green-700 dark:text-green-400',
  '评测中': 'bg-violet-500/20 text-violet-700 dark:text-violet-400',
  '未开始': 'bg-gray-500/20 text-gray-600 dark:text-gray-400',
};

function EvaluationResults() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">

      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">

        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <main className="grow">
          <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">

            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl text-gray-800 dark:text-gray-100 font-bold">评测结果</h1>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-3xl">
                查看不同 AI Agent 测试任务的通过率、失败样本、幻觉风险和风险等级，辅助判断 Agent 是否达到上线标准。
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
                      <th className="p-2"><div className="font-semibold text-left">评测任务</div></th>
                      <th className="p-2"><div className="font-semibold text-left">测试 Agent</div></th>
                      <th className="p-2"><div className="font-semibold text-center">样本数</div></th>
                      <th className="p-2"><div className="font-semibold text-center">通过数</div></th>
                      <th className="p-2"><div className="font-semibold text-center">失败数</div></th>
                      <th className="p-2"><div className="font-semibold text-center">通过率</div></th>
                      <th className="p-2"><div className="font-semibold text-center">幻觉率</div></th>
                      <th className="p-2"><div className="font-semibold text-center">风险等级</div></th>
                      <th className="p-2"><div className="font-semibold text-center">评测状态</div></th>
                    </tr>
                  </thead>
                  <tbody className="text-sm font-medium divide-y divide-gray-100 dark:divide-gray-700/60">
                    {results.map((row) => (
                      <tr key={row.task}>
                        <td className="p-2">
                          <div className="text-gray-800 dark:text-gray-100">{row.task}</div>
                        </td>
                        <td className="p-2">
                          <div className="text-gray-600 dark:text-gray-400">{row.agent}</div>
                        </td>
                        <td className="p-2">
                          <div className="text-center">{row.samples}</div>
                        </td>
                        <td className="p-2">
                          <div className="text-center">{row.passed}</div>
                        </td>
                        <td className="p-2">
                          <div className="text-center">{row.failed}</div>
                        </td>
                        <td className="p-2">
                          <div className="text-center text-green-500">{row.passRate}</div>
                        </td>
                        <td className="p-2">
                          <div className="text-center">{row.hallucinationRate}</div>
                        </td>
                        <td className="p-2">
                          <div className="text-center">
                            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${riskLevelStyles[row.riskLevel]}`}>
                              {row.riskLevel}
                            </span>
                          </div>
                        </td>
                        <td className="p-2">
                          <div className="text-center">
                            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${evalStatusStyles[row.status]}`}>
                              {row.status}
                            </span>
                          </div>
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

export default EvaluationResults;
