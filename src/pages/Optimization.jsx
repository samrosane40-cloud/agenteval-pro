import React, { useState } from 'react';

import Sidebar from '../partials/Sidebar';
import Header from '../partials/Header';

const stats = [
  { label: '优化建议总数', value: '24' },
  { label: '高优先级建议', value: '6' },
  { label: '待处理建议', value: '14' },
  { label: '已完成建议', value: '10' },
];

const suggestions = [
  { title: '为客服 Agent 增加售后政策引用约束', agent: '客服 Agent', source: '信息编造类错误占比偏高', type: 'RAG 知识库优化', priority: 'P0', benefit: '降低政策类幻觉率，提高回答可信度', status: '待处理' },
  { title: '为简历优化 Agent 增加真实性约束', agent: '简历优化 Agent', source: '存在过度美化用户经历问题', type: 'Prompt 优化', priority: 'P1', benefit: '减少虚假包装风险，提高内容合规性', status: '待处理' },
  { title: '提升音乐创作 Agent 对风格词的遵循能力', agent: 'AI 音乐创作 Agent', source: '多次忽略用户指定音乐风格', type: 'Prompt 优化', priority: 'P1', benefit: '提高生成结果与用户意图的一致性', status: '进行中' },
  { title: '为翻译阅读 Agent 增加术语表一致性检查', agent: '翻译阅读 Agent', source: '专业术语翻译不一致', type: 'RAG 知识库优化', priority: 'P1', benefit: '提升长文档阅读稳定性和术语一致性', status: '待处理' },
  { title: '为数据分析 Agent 增加结论置信度提示', agent: '数据分析 Agent', source: '存在推理过度和因果误判问题', type: '输出格式约束', priority: 'P0', benefit: '降低误导性分析结论风险', status: '待处理' },
  { title: '为高风险问题增加人工兜底策略', agent: '客服 Agent', source: '高风险售后问题处理不稳定', type: '人工兜底策略', priority: 'P0', benefit: '减少高风险自动回复造成的业务损失', status: '已完成' },
];

const priorityStyles = {
  P0: 'bg-red-500/20 text-red-700 dark:text-red-400',
  P1: 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400',
  P2: 'bg-gray-500/20 text-gray-600 dark:text-gray-400',
};

const suggestionStatusStyles = {
  '待处理': 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400',
  '进行中': 'bg-violet-500/20 text-violet-700 dark:text-violet-400',
  '已完成': 'bg-green-500/20 text-green-700 dark:text-green-400',
};

function Optimization() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">

      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">

        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <main className="grow">
          <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">

            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl text-gray-800 dark:text-gray-100 font-bold">优化建议</h1>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-3xl">
                基于评测结果和错误案例，沉淀 Prompt、RAG 知识库、工具调用和人工兜底等优化建议，帮助团队持续提升 AI Agent 的准确性、稳定性和可控性。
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
                      <th className="p-2"><div className="font-semibold text-left">建议标题</div></th>
                      <th className="p-2"><div className="font-semibold text-left">关联 Agent</div></th>
                      <th className="p-2"><div className="font-semibold text-left">问题来源</div></th>
                      <th className="p-2"><div className="font-semibold text-left">优化类型</div></th>
                      <th className="p-2"><div className="font-semibold text-center">优先级</div></th>
                      <th className="p-2"><div className="font-semibold text-left">预期收益</div></th>
                      <th className="p-2"><div className="font-semibold text-center">当前状态</div></th>
                    </tr>
                  </thead>
                  <tbody className="text-sm font-medium divide-y divide-gray-100 dark:divide-gray-700/60">
                    {suggestions.map((item) => (
                      <tr key={item.title}>
                        <td className="p-2">
                          <div className="text-gray-800 dark:text-gray-100">{item.title}</div>
                        </td>
                        <td className="p-2">
                          <div className="text-gray-600 dark:text-gray-400">{item.agent}</div>
                        </td>
                        <td className="p-2">
                          <div className="text-gray-600 dark:text-gray-400">{item.source}</div>
                        </td>
                        <td className="p-2">
                          <div className="text-gray-600 dark:text-gray-400">{item.type}</div>
                        </td>
                        <td className="p-2">
                          <div className="text-center">
                            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${priorityStyles[item.priority]}`}>
                              {item.priority}
                            </span>
                          </div>
                        </td>
                        <td className="p-2">
                          <div className="text-gray-600 dark:text-gray-400">{item.benefit}</div>
                        </td>
                        <td className="p-2">
                          <div className="text-center">
                            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${suggestionStatusStyles[item.status]}`}>
                              {item.status}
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

export default Optimization;
