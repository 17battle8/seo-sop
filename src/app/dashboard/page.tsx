"use client";

import { ContentLayout } from "@/components/ContentLayout";

export default function DashboardPage() {
  return (
    <ContentLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">仪表板</h1>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard label="追踪关键词" value="1,234" change="+12" positive />
          <MetricCard label="进行中任务" value="23" change="-3" />
          <MetricCard label="平均排名" value="18.5" change="+2.3" positive />
          <MetricCard label="待处理告警" value="5" change="+2" />
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">排名趋势</h2>
          <div className="h-64 bg-gray-50 rounded flex items-center justify-center text-gray-500">
            排名趋势图表区域
          </div>
        </div>
      </div>
    </ContentLayout>
  );
}

function MetricCard({
  label,
  value,
  change,
  positive = false,
}: {
  label: string;
  value: string;
  change: string;
  positive?: boolean;
}) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600">{label}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`text-2xl ${positive ? "text-green-500" : "text-red-500"}`}>
          {change}
        </div>
      </div>
    </div>
  );
}
