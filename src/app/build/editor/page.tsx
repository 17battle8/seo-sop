"use client";

import { useState } from "react";
import { Hash, Save } from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";

export default function EditorPage() {
  const [title, setTitle] = useState("Best SEO Tools 2026");
  const [content, setContent] = useState(
    "这是一篇关于最佳 SEO 工具的完整指南..."
  );

  const wordCount = content
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  };

  return (
    <ContentLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">内容编辑器</h1>
          <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90">
            <Save className="w-5 h-5" />
            保存
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  文章标题
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  文章内容
                </label>
                <textarea
                  value={content}
                  onChange={handleContentChange}
                  rows={15}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary font-mono text-sm"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h3 className="font-bold text-gray-900 mb-4">字数统计</h3>
              <div className="flex items-center gap-3 mb-4">
                <Hash className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">总词数</p>
                  <p className="text-2xl font-bold text-gray-900">{wordCount}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h3 className="font-bold text-gray-900 mb-4">SEO 提示</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>标题包含主关键词</li>
                <li>需要增加内部链接</li>
                <li>建议增加图片</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </ContentLayout>
  );
}
