"use client";

import { BookOpen, ChevronRight, Filter, Plus, Search } from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";

const articles = [
  {
    title: "SEO 基础知识",
    description: "学习 SEO 的基本概念和工作原理。",
    category: "基础知识",
  },
  {
    title: "关键词研究方法",
    description: "沉淀关键词扩展、筛选和聚类的方法。",
    category: "关键词",
  },
  {
    title: "内容优化指南",
    description: "创建更清晰、更完整、更可排名的 SEO 内容。",
    category: "内容",
  },
  {
    title: "技术 SEO 检查清单",
    description: "站点技术优化的常用检查项和处理流程。",
    category: "技术",
  },
];

export default function KnowledgePage() {
  return (
    <ContentLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">知识库</h1>
            <p className="mt-1 text-sm text-gray-500">复用关键词、竞品、模板和 SEO 方法论。</p>
          </div>
          <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary/90">
            <Plus className="h-5 w-5" />
            新建文章
          </button>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <div className="flex gap-4">
            <div className="flex flex-1 items-center gap-2 rounded-lg border border-gray-300 px-3 py-2">
              <Search className="h-5 w-5 text-gray-400" />
              <input type="text" placeholder="搜索文章..." className="flex-1 text-sm outline-none" />
            </div>
            <button className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 hover:bg-gray-50">
              <Filter className="h-5 w-5" />
              分类
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {articles.map((article) => (
            <div key={article.title} className="rounded-lg border border-gray-200 bg-white p-6 transition hover:shadow-lg">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-50">
                  <BookOpen className="h-6 w-6 text-blue-500" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-1 text-lg font-bold text-gray-900">{article.title}</h3>
                  <p className="mb-3 text-sm text-gray-600">{article.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-700">{article.category}</span>
                    <ChevronRight className="h-4 w-4 text-gray-400" />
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
