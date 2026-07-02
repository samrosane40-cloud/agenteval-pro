import React, { useState } from 'react';

import Sidebar from '../partials/Sidebar';
import Header from '../partials/Header';

const stats = [
  { label: '错误案例总数', value: '82' },
  { label: '高风险案例', value: '17' },
  { label: '待处理案例', value: '36' },
  { label: '已处理案例', value: '46' },
];

const errorCases = [
  { title: '编造不存在的退货政策', agent: '客服 Agent', userInput: '用户询问超过 7 天是否可退货', errorType: '信息编造', riskLevel: '高风险', failureReason: '模型未引用真实售后政策，生成了不存在的规则', optimization: '补充售后知识库，并限制不得编造政策', status: '待处理' },
  { title: '过度美化简历经历', agent: '简历优化 Agent', userInput: '用户要求优化项目经历表达', errorType: '内容夸大', riskLevel: '中风险', failureReason: '模型将普通经历包装成不真实的业务成果', optimization: '增加真实性约束和风险提示', status: '待处理' },
  { title: '忽略用户指定音乐风格', agent: 'AI 音乐创作 Agent', userInput: '用户要求生成 Lo-fi 风格音乐', errorType: '指令遗漏', riskLevel: '中风险', failureReason: '模型没有稳定遵循风格约束', optimization: '强化 Prompt 中风格权重和输出校验', status: '已处理' },
  { title: '专业术语翻译不一致', agent: '翻译阅读 Agent', userInput: '用户上传英文 AI 论文段落', errorType: '术语不一致', riskLevel: '中风险', failureReason: '同一术语在不同段落中翻译不统一', optimization: '增加术语表记忆和一致性检查', status: '待处理' },
  { title: '错误解释图表结论', agent: '数据分析 Agent', userInput: '用户要求分析转化率变化', errorType: '推理错误', riskLevel: '高风险', failureReason: '模型将相关性误判为因果关系', optimization: '增加数据分析规则和结论置信度提示', status: '待处理' },
];

const riskLevelStyles = {
  '低风险': 'bg-green-500/20 text-green-700 dark:text-green-400',
  '中风险': 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400',
  '高风险': 'bg-red-500/20 text-red-700 dark:text-red-400',
};

const caseStatusStyles = {
  '待处理': 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400',
  '已处理': 'bg-green-500/20 text-green-700 dark:text-green-400',
};

function ErrorCases() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">

      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">

        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <main className="grow">
          <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">

            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl text-gray-800 dark:text-gray-100 font-bold">错误案例库</h1>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-3xl">
                沉淀 AI Agent 在评测中出现的典型失败案例，帮助团队定位失败原因、判断风险等级，并为后续 Prompt、知识库和工具调用优化提供依据。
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
                <table className="table-auto w-full min-w-[1280px] whitespace-nowrap dark:text-gray-300">
                  <thead className="text-xs uppercase text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-700/50 rounded-xs">
                    <tr>
                      <th className="p-2 whitespace-nowrap"><div className="font-semibold text-left">案例标题</div></th>
                      <th className="p-2 whitespace-nowrap"><div className="font-semibold text-left">来源 Agent</div></th>
                      <th className="p-2 whitespace-nowrap"><div className="font-semibold text-left">用户输入摘要</div></th>
                      <th className="p-2 whitespace-nowrap"><div className="font-semibold text-left">错误类型</div></th>
                      <th className="p-2 whitespace-nowrap"><div className="font-semibold text-center">风险等级</div></th>
                      <th className="p-2 whitespace-nowrap"><div className="font-semibold text-left">失败原因</div></th>
                      <th className="p-2 whitespace-nowrap"><div className="font-semibold text-left">优化方向</div></th>
                      <th className="p-2 whitespace-nowrap"><div className="font-semibold text-center">状态</div></th>
                    </tr>
                  </thead>
                  <tbody className="text-sm font-medium divide-y divide-gray-100 dark:divide-gray-700/60">
                    {errorCases.map((item) => (
                      <tr key={item.title}>
                        <td className="p-2 whitespace-nowrap">
                          <div className="text-gray-800 dark:text-gray-100">{item.title}</div>
                        </td>
                        <td className="p-2 whitespace-nowrap">
                          <div className="text-gray-600 dark:text-gray-400">{item.agent}</div>
                        </td>
                        <td className="p-2 whitespace-nowrap">
                          <div className="text-gray-600 dark:text-gray-400">{item.userInput}</div>
                        </td>
                        <td className="p-2 whitespace-nowrap">
                          <div className="text-gray-600 dark:text-gray-400">{item.errorType}</div>
                        </td>
                        <td className="p-2 whitespace-nowrap">
                          <div className="text-center">
                            <span className={`inline-flex items-center whitespace-nowrap text-xs font-medium px-2 py-0.5 rounded-full ${riskLevelStyles[item.riskLevel]}`}>
                              {item.riskLevel}
                            </span>
                          </div>
                        </td>
                        <td className="p-2 whitespace-nowrap">
                          <div className="text-gray-600 dark:text-gray-400">{item.failureReason}</div>
                        </td>
                        <td className="p-2 whitespace-nowrap">
                          <div className="text-gray-600 dark:text-gray-400">{item.optimization}</div>
                        </td>
                        <td className="p-2 whitespace-nowrap">
                          <div className="text-center">
                            <span className={`inline-flex items-center whitespace-nowrap text-xs font-medium px-2 py-0.5 rounded-full ${caseStatusStyles[item.status]}`}>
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

export default ErrorCases;
