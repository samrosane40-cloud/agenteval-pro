import React, { useState } from 'react';

import Sidebar from '../partials/Sidebar';
import Header from '../partials/Header';

const stats = [
  { label: '启用评测维度', value: '6 项' },
  { label: '风险等级规则', value: '3 级' },
  { label: '测试样本规则', value: '5 类' },
  { label: '优化建议类型', value: '6 类' },
];

const configItems = [
  { name: '任务成功率阈值', description: '用于判断 Agent 是否达到基础可用标准', rule: '低于 80% 标记为待优化', modules: '评测结果 / 工作台', status: '已启用' },
  { name: '幻觉率阈值', description: '用于识别 Agent 是否存在高风险编造问题', rule: '高于 10% 标记为高风险', modules: '评测结果 / 错误案例库', status: '已启用' },
  { name: '响应时间阈值', description: '用于评估 Agent 回复速度是否满足业务要求', rule: '高于 3s 标记为性能待优化', modules: '工作台 / Agent 管理', status: '已启用' },
  { name: '错误类型分类', description: '用于统一沉淀错误案例类型', rule: '信息编造、答非所问、工具调用失败、术语不一致、推理错误', modules: '错误案例库', status: '已启用' },
  { name: '优化建议类型', description: '用于规范后续优化方向', rule: 'Prompt 优化、RAG 知识库优化、工具调用优化、人工兜底策略、输出格式约束、测试集补充', modules: '优化建议', status: '已启用' },
  { name: '高风险兜底规则', description: '用于限制高风险问题由 Agent 直接回答', rule: '高风险售后、法律、医疗、财务问题建议转人工', modules: '错误案例库 / 优化建议', status: '待完善' },
];

const configStatusStyles = {
  '已启用': 'bg-green-500/20 text-green-700 dark:text-green-400',
  '待完善': 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400',
};

function Settings() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">

      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">

        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <main className="grow">
          <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">

            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl text-gray-800 dark:text-gray-100 font-bold">设置</h1>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-3xl">
                配置 AI Agent 评测后台的评测维度、风险阈值、测试样本规则和优化建议生成规则，用于保证评测流程稳定、统一、可追踪。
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
                      <th className="p-2"><div className="font-semibold text-left">配置项</div></th>
                      <th className="p-2"><div className="font-semibold text-left">配置说明</div></th>
                      <th className="p-2"><div className="font-semibold text-left">当前规则</div></th>
                      <th className="p-2"><div className="font-semibold text-left">影响模块</div></th>
                      <th className="p-2"><div className="font-semibold text-center">状态</div></th>
                    </tr>
                  </thead>
                  <tbody className="text-sm font-medium divide-y divide-gray-100 dark:divide-gray-700/60">
                    {configItems.map((item) => (
                      <tr key={item.name}>
                        <td className="p-2">
                          <div className="text-gray-800 dark:text-gray-100">{item.name}</div>
                        </td>
                        <td className="p-2">
                          <div className="text-gray-600 dark:text-gray-400">{item.description}</div>
                        </td>
                        <td className="p-2">
                          <div className="text-gray-600 dark:text-gray-400">{item.rule}</div>
                        </td>
                        <td className="p-2">
                          <div className="text-gray-600 dark:text-gray-400">{item.modules}</div>
                        </td>
                        <td className="p-2">
                          <div className="text-center">
                            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${configStatusStyles[item.status]}`}>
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

export default Settings;
