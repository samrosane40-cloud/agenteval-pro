import React from 'react';

const agentRankings = [
  { rank: 1, name: '客服 Agent', scene: '电商售后咨询', successRate: '88.6%', hallucinationRate: '5.2%', responseTime: '1.6s', status: '运行中' },
  { rank: 2, name: '简历优化 Agent', scene: '求职简历优化', successRate: '87.1%', hallucinationRate: '7.3%', responseTime: '2.1s', status: '运行中' },
  { rank: 3, name: 'AI 音乐创作 Agent', scene: '音乐创作生成', successRate: '82.4%', hallucinationRate: '6.1%', responseTime: '2.8s', status: '待优化' },
  { rank: 4, name: '翻译阅读 Agent', scene: '文档翻译阅读', successRate: '80.3%', hallucinationRate: '8.7%', responseTime: '1.9s', status: '运行中' },
  { rank: 5, name: '数据分析 Agent', scene: '数据分析洞察', successRate: '78.6%', hallucinationRate: '9.3%', responseTime: '2.3s', status: '待优化' },
];

const agentStatusStyles = {
  '运行中': 'bg-green-500/20 text-green-700 dark:text-green-400',
  '待优化': 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400',
};

function DashboardCard07() {
  return (
    <div className="col-span-full bg-white dark:bg-gray-800 shadow-xs rounded-xl">
      <header className="px-5 py-4 border-b border-gray-100 dark:border-gray-700/60">
        <h2 className="font-semibold text-gray-800 dark:text-gray-100">Agent 表现排行</h2>
      </header>
      <div className="p-3">
        <div className="overflow-x-auto">
          <table className="table-auto w-full dark:text-gray-300">
            <thead className="text-xs uppercase text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-700/50 rounded-xs">
              <tr>
                <th className="p-2"><div className="font-semibold text-left">排名</div></th>
                <th className="p-2"><div className="font-semibold text-left">Agent 名称</div></th>
                <th className="p-2"><div className="font-semibold text-left">业务场景</div></th>
                <th className="p-2"><div className="font-semibold text-center">任务成功率</div></th>
                <th className="p-2"><div className="font-semibold text-center">幻觉率</div></th>
                <th className="p-2"><div className="font-semibold text-center">响应时间</div></th>
                <th className="p-2"><div className="font-semibold text-center">状态</div></th>
              </tr>
            </thead>
            <tbody className="text-sm font-medium divide-y divide-gray-100 dark:divide-gray-700/60">
              {agentRankings.map((agent) => (
                <tr key={agent.rank}>
                  <td className="p-2">
                    <div className="text-gray-800 dark:text-gray-100 font-semibold">{agent.rank}</div>
                  </td>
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
  );
}

export default DashboardCard07;
