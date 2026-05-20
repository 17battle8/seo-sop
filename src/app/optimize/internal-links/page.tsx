"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";

export default function InternalLinksPage() {
  const [links] = useState([
    {
      id: "1",
      source: "首页",
      target: "关键词研究指南",
      anchor: "了解更多",
      authority: 95,
    },
    {
      id: "2",
      source: "SEO 指南",
      target: "最佳实践",
      anchor: "最佳实践",
      authority: 78,
    },
  ]);

  return (
    <ContentLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">内链优化</h1>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90">
            <Plus className="w-5 h-5" />
            添加内链
          </button>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  源页面
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  目标页面
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  锚文本
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  权限值
                </th>
              </tr>
            </thead>
            <tbody>
              {links.map((link) => (
                <tr key={link.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {link.source}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {link.target}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {link.anchor}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {link.authority}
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
