"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";

export default function ContentGapPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const contentGaps = [
    {
      id: "1",
      keyword: "seo tutorial",
      searchVolume: 3200,
      competitors: 5,
      difficulty: "中等",
      opportunity: "高",
    },
    {
      id: "2",
      keyword: "keyword research guide",
      searchVolume: 2100,
      competitors: 3,
      difficulty: "低",
      opportunity: "高",
    },
  ];

  return (
    <ContentLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">内容缺口</h1>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex gap-4">
            <div className="flex-1 flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg">
              <Search className="w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="搜索关键词..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 outline-none text-sm"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {contentGaps.map((gap) => (
            <div
              key={gap.id}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {gap.keyword}
                  </h3>
                  <div className="flex gap-4 text-sm text-gray-600">
                    <span>搜索量: {gap.searchVolume.toLocaleString()}</span>
                    <span>竞争对手数: {gap.competitors}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1">难度</p>
                  <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded text-sm">
                    {gap.difficulty}
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1">机会度</p>
                  <div className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded text-sm">
                    {gap.opportunity}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ContentLayout>
  );
}
