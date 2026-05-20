"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";

export default function MetaPage() {
  const [pages] = useState([
    {
      id: "1",
      title: "Best SEO Tools 2026",
      url: "example.com/best-seo-tools",
      metaTitle: "Best SEO Tools 2026 - Complete Guide",
      metaDescription: "Discover the best SEO tools for your website...",
      hasOgImage: true,
    },
  ]);

  return (
    <ContentLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Meta 优化</h1>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90">
            <Plus className="w-5 h-5" />
            新增
          </button>
        </div>

        <div className="space-y-4">
          {pages.map((page) => (
            <div
              key={page.id}
              className="bg-white rounded-lg border border-gray-200 p-6"
            >
              <div className="mb-4">
                <h3 className="font-bold text-gray-900 mb-1">{page.title}</h3>
                <p className="text-sm text-gray-500">{page.url}</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Meta 标题 ({page.metaTitle.length}/60)
                  </label>
                  <input
                    type="text"
                    defaultValue={page.metaTitle}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Meta 描述 ({page.metaDescription.length}/160)
                  </label>
                  <textarea
                    rows={3}
                    defaultValue={page.metaDescription}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    OG 图片
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="输入 OG 图片 URL"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                    />
                    {page.hasOgImage && (
                      <span className="text-green-600 text-sm">已设置</span>
                    )}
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
