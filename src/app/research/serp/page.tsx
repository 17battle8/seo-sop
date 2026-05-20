"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";

export default function SerpPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const serpResults = [
    {
      id: "1",
      keyword: "best seo tools",
      position: 3,
      url: "example.com/best-seo-tools",
      searchVolume: 2400,
      difficulty: 42,
    },
    {
      id: "2",
      keyword: "free vpn",
      position: 8,
      url: "example.com/free-vpn",
      searchVolume: 5600,
      difficulty: 58,
    },
  ];

  return (
    <ContentLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">SERP 分析</h1>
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

        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  关键词
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  排名
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  URL
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  搜索量
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  难度
                </th>
              </tr>
            </thead>
            <tbody>
              {serpResults.map((result) => (
                <tr key={result.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {result.keyword}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    #{result.position}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {result.url}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {result.searchVolume.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="w-12 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500"
                        style={{ width: `${result.difficulty}%` }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ContentLayout>
  );
}
