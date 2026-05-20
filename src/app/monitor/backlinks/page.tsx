"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";

export default function BacklinksPage() {
  const [backlinks] = useState([
    {
      id: "1",
      source: "techblog.com",
      anchor: "SEO Tools Guide",
      da: 68,
      type: "dofollow",
    },
    {
      id: "2",
      source: "marketing-tips.org",
      anchor: "best seo tools",
      da: 52,
      type: "nofollow",
    },
  ]);

  return (
    <ContentLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">外链分析</h1>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90">
            <Plus className="w-5 h-5" />
            刷新数据
          </button>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  来源网站
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  锚文本
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  DA
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                  类型
                </th>
              </tr>
            </thead>
            <tbody>
              {backlinks.map((link) => (
                <tr key={link.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {link.source}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {link.anchor}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{link.da}</td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={
                        link.type === "dofollow"
                          ? "bg-green-100 text-green-700 px-2 py-1 rounded text-xs"
                          : "bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                      }
                    >
                      {link.type}
                    </span>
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
