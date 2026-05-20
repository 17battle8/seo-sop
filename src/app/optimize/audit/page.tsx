"use client";

import { Plus } from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";

export default function AuditPage() {
  const auditItems = [
    {
      id: "1",
      title: "页面加载速度",
      score: 92,
      recommendation: "页面加载速度很好",
    },
    {
      id: "2",
      title: "移动端友好性",
      score: 100,
      recommendation: "完全适配移动设备",
    },
    {
      id: "3",
      title: "Meta 标签",
      score: 65,
      recommendation: "需要优化 Meta 描述",
    },
  ];

  return (
    <ContentLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">页面审计</h1>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90">
            <Plus className="w-5 h-5" />
            新建审计
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {auditItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-gray-900">
                  {item.title}
                </h3>
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary">
                    {item.score}
                  </div>
                  <p className="text-sm text-gray-500">/100</p>
                </div>
              </div>
              <p className="text-gray-600 mb-3">{item.recommendation}</p>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary"
                  style={{ width: `${item.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </ContentLayout>
  );
}
