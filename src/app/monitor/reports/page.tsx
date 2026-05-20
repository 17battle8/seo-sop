"use client";

import { Download } from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";

const reports = [
  {
    id: "1",
    name: "2026 年 5 月 SEO 报告",
    date: "2026-05-18",
    keywords: 234,
    traffic: 45000,
  },
  {
    id: "2",
    name: "2026 年 4 月 SEO 报告",
    date: "2026-04-30",
    keywords: 212,
    traffic: 38000,
  },
];

export default function ReportsPage() {
  return (
    <ContentLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">表现报告</h1>
          <p className="mt-1 text-sm text-gray-500">查看并导出站点 SEO 周报、月报和关键指标摘要。</p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {reports.map((report) => (
            <div
              key={report.id}
              className="rounded-lg border border-gray-200 bg-white p-6 transition hover:shadow-lg"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="mb-2 font-bold text-gray-900">{report.name}</h3>
                  <div className="grid grid-cols-1 gap-4 text-sm text-gray-600 md:grid-cols-3">
                    <div>
                      <p className="text-gray-500">生成日期</p>
                      <p className="font-medium text-gray-900">{report.date}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">追踪关键词</p>
                      <p className="font-medium text-gray-900">{report.keywords}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">有机流量</p>
                      <p className="font-medium text-gray-900">
                        {report.traffic.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
                <button className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 hover:bg-gray-50">
                  <Download className="h-4 w-4" />
                  下载
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ContentLayout>
  );
}
