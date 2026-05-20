"use client";

import Link from "next/link";
import { BarChart3, ChevronRight, FileSearch, FileText, Plus, Tags } from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";

const researchItems = [
  {
    title: "关键词研究",
    href: "/research/keywords",
    description: "扩展、筛选并沉淀目标关键词库。",
    icon: Tags,
  },
  {
    title: "竞品分析",
    href: "/research/competitors",
    description: "分析竞品流量、关键词和内容机会。",
    icon: FileSearch,
  },
  {
    title: "SERP 分析",
    href: "/research/serp",
    description: "拆解搜索结果页意图、特征和排名格局。",
    icon: BarChart3,
  },
  {
    title: "内容缺口",
    href: "/research/content-gap",
    description: "发现尚未覆盖的主题和高价值页面机会。",
    icon: FileText,
  },
];

export default function ResearchPage() {
  return (
    <ContentLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">调研分析</h1>
            <p className="mt-1 text-sm text-gray-500">把关键词、竞品和 SERP 结论沉淀成可执行的内容计划。</p>
          </div>
          <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary/90">
            <Plus className="h-5 w-5" />
            新建调研
          </button>
        </div>

        <ModuleGrid items={researchItems} />
      </div>
    </ContentLayout>
  );
}

function ModuleGrid({ items }: { items: typeof researchItems }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-lg border border-gray-200 bg-white p-6 transition hover:border-primary hover:shadow-lg"
          >
            <Icon className="mb-4 h-6 w-6 text-primary" />
            <h3 className="mb-2 text-lg font-bold text-gray-900">{item.title}</h3>
            <p className="mb-4 text-sm text-gray-600">{item.description}</p>
            <div className="flex items-center text-sm font-medium text-primary">
              进入 <ChevronRight className="ml-1 h-4 w-4" />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
