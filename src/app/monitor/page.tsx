"use client";

import Link from "next/link";
import { Bell, ChevronRight, FileChartColumn, Link2, Plus, TrendingUp } from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";

const monitorItems = [
  {
    title: "排名追踪",
    href: "/monitor/rankings",
    description: "跟踪关键词排名、变化趋势和 SERP 特征。",
    icon: TrendingUp,
  },
  {
    title: "外链分析",
    href: "/monitor/backlinks",
    description: "观察外链增长、丢失和引用域质量。",
    icon: Link2,
  },
  {
    title: "表现报告",
    href: "/monitor/reports",
    description: "生成周报、月报和流量表现摘要。",
    icon: FileChartColumn,
  },
  {
    title: "告警中心",
    href: "/monitor/alerts",
    description: "处理排名、流量和技术异常告警。",
    icon: Bell,
  },
];

export default function MonitorPage() {
  return (
    <ContentLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">监控告警</h1>
            <p className="mt-1 text-sm text-gray-500">持续观察站点表现，把异常转成可处理任务。</p>
          </div>
          <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary/90">
            <Plus className="h-5 w-5" />
            新建监控
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {monitorItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg border border-gray-200 bg-white p-6 transition hover:border-primary hover:shadow-lg"
              >
                <Icon className="mb-4 h-6 w-6 text-primary" />
                <h3 className="mb-2 text-lg font-bold text-gray-900">{item.title}</h3>
                <p className="mb-4 text-sm text-gray-600">{item.description}</p>
                <div className="flex items-center text-sm font-medium text-primary">
                  进入 <ChevronRight className="ml-1 h-4 w-4" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </ContentLayout>
  );
}
