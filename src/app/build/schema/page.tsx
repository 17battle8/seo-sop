"use client";

import { useState } from "react";
import { Copy, Download } from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";

export default function SchemaPage() {
  const [schemaType, setSchemaType] = useState("Article");
  const [schemaCode, setSchemaCode] = useState(`{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Best SEO Tools 2026",
  "description": "Complete guide to best SEO tools",
  "author": {
    "@type": "Person",
    "name": "SEO Expert"
  }
}`);

  return (
    <ContentLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Schema生成</h1>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Schema类型
              </label>
              <select
                value={schemaType}
                onChange={(e) => setSchemaType(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              >
                <option>Article</option>
                <option>Product</option>
                <option>Organization</option>
                <option>LocalBusiness</option>
                <option>BreadcrumbList</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Schema代码
              </label>
              <textarea
                value={schemaCode}
                onChange={(e) => setSchemaCode(e.target.value)}
                rows={12}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg font-mono text-sm"
              />
            </div>

            <div className="flex gap-2">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Copy className="w-5 h-5" />
                复制
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Download className="w-5 h-5" />
                下载
              </button>
            </div>
          </div>
        </div>

        <div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-bold text-gray-900 mb-4">验证</h3>
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm">
              <p className="text-green-700">✓ Schema验证成功</p>
            </div>
          </div>
        </div>
      </div>
    </ContentLayout>
  );
}
