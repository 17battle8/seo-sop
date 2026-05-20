"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";

export default function RefreshPage() {
  const [contentList] = useState([
    {
      id: "1",
      title: "Best SEO Tools",
      lastUpdated: "2026-03-15",
      views: 12500,
      ranking: "#5",
      status: "待更新",
    },
    {
      id: "2",
      title: "Keyword Research Guide",
      lastUpdated: "2026-02-20",
      views: 8900,
      ranking: "#12",
      status: "待更新",
    },
  ]);

  return (
    <ContentLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">内容刷新</h1>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90">
            <Plus className="w-5 h-5" />
            刷新内容
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {contentList.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500">
                    最后更新 {item.lastUpdated}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">
                    {item.ranking}
                  </div>
                  <p className="text-sm text-gray-500">
                    {item.views.toLocaleString()} 浏览量
                  </p>
                </div>
              </div>
              <div className="bg-yellow-50 border border-yellow-200 rounded px-3 py-2 text-sm text-yellow-700">
                {item.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </ContentLayout>
  );
}
