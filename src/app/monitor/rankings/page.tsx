"use client";

import { useState } from "react";
import { TrendingDown, TrendingUp } from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";

export default function RankingsPage() {
  const [rankings] = useState([
    {
      id: "1",
      keyword: "best seo tools",
      position: 5,
      change: 2,
      volume: 2400,
      trend: "up",
    },
    {
      id: "2",
      keyword: "free vpn",
      position: 8,
      change: -1,
      volume: 5600,
      trend: "down",
    },
  ]);

  return (
    <ContentLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">排名追踪</h1>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  关键词
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  排名
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  变化
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  搜索量
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  趋势
                </th>
              </tr>
            </thead>
            <tbody>
              {rankings.map((item) => (
                <tr key={item.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {item.keyword}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    #{item.position}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={
                        item.change > 0 ? "text-green-600" : "text-red-600"
                      }
                    >
                      {item.change > 0 ? "+" : ""}
                      {item.change}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {item.volume.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    {item.trend === "up" ? (
                      <TrendingUp className="w-4 h-4 text-green-600" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-600" />
                    )}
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
