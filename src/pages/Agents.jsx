import React, { useState } from 'react';

import Sidebar from '../partials/Sidebar';
import Header from '../partials/Header';

const agents = [
  { name: '客服 Agent', scene: '电商售后咨询', successRate: '88.6%', hallucinationRate: '5.2%', responseTime: '1.6s', status: '运行中' },
  { name: '简历优化 Agent', scene: '求职简历优化', successRate: '87.1%', hallucinationRate: '7.3%', responseTime: '2.1s', status: '运行中' },
  { name: 'AI 音乐创作 Agent', scene: '音乐创作生成', successRate: '82.4%', hallucinationRate: '6.1%', responseTime: '2.8s', status: '待优化' },
  { name: '翻译阅读 Agent', scene: '文档翻译阅读', successRate: '80.3%', hallucinationRate: '8.7%', responseTime: '1.9s', status: '运行中' },
  { name: '数据分析 Agent', scene: '数据分析洞察', successRate: '78.6%', hallucinationRate: '9.3%', responseTime: '2.3s', status: '待优化' },
];

const agentStatusStyles = {
  '运行中': 'bg-green-500/20 text-green-700 dark:text-green-400',
  '待优化': 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400',
};

function Agents() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">

      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">

        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <main className="grow">
          <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">

            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl text-gray-800 dark:text-gray-100 font-bold">Agent 管理</h1>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-3xl">
                统一查看不同业务 Agent 的运行状态和核心评测指标。
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 shadow-xs rounded-xl">
              <div className="p-3 overflow-x-auto">
                <table className="table-auto w-full dark:text-gray-300">
                  <thead className="text-xs uppercase text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-700/50 rounded-xs">
                    <tr>
                      <th className="p-2"><div className="font-semibold text-left">Agent 名称</div></th>
                      <th className="p-2"><div className="font-semibold text-left">业务场景</div></th>
                      <th className="p-2"><div className="font-semibold text-center">任务成功率</div></th>
                      <th className="p-2"><div className="font-semibold text-center">幻觉率</div></th>
                      <th className="p-2"><div className="font-semibold text-center">平均响应时间</div></th>
                      <th className="p-2"><div className="font-semibold text-center">状态</div></th>
                    </tr>
                  </thead>
                  <tbody className="text-sm font-medium divide-y divide-gray-100 dark:divide-gray-700/60">
                    {agents.map((agent) => (
                      <tr key={agent.name}>
                        <td className="p-2">
                          <div className="text-gray-800 dark:text-gray-100">{agent.name}</div>
                        </td>
                        <td className="p-2">
                          <div className="text-gray-600 dark:text-gray-400">{agent.scene}</div>
                        </td>
                        <td className="p-2">
                          <div className="text-center text-green-500">{agent.successRate}</div>
                        </td>
                        <td className="p-2">
                          <div className="text-center">{agent.hallucinationRate}</div>
                        </td>
                        <td className="p-2">
                          <div className="text-center">{agent.responseTime}</div>
                        </td>
                        <td className="p-2">
                          <div className="text-center">
                            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${agentStatusStyles[agent.status]}`}>
                              {agent.status}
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

export default Agents;
