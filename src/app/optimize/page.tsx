"use client";

import Link from "next/link";
import { ChevronRight, FileSearch, Link2, Plus, RefreshCw, Wrench } from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";

const optimizeItems = [
  {
    title: "页面审计",
    href: "/optimize/audit",
    description: "检查页面质量、Meta、可读性和 SEO 基础项。",
    icon: FileSearch,
  },
  {
    title: "技术 SEO",
    href: "/optimize/technical",
    description: "跟踪性能、爬取、索引和技术问题。",
    icon: Wrench,
  },
  {
    title: "内链优化",
    href: "/optimize/internal-links",
    description: "优化站内链接结构和页面权重流动。",
    icon: Link2,
  },
  {
    title: "内容刷新",
    href: "/optimize/refresh",
    description: "发现并更新排名下滑或过期内容。",
    icon: RefreshCw,
  },
];

export default function OptimizePage() {
  return (
    <ContentLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">SEO 优化</h1>
            <p className="mt-1 text-sm text-gray-500">围绕内容、技术和链接持续提升站点健康度。</p>
          </div>
          <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary/90">
            <Plus className="h-5 w-5" />
            新建优化
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {optimizeItems.map((item) => {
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
      </div>
    </ContentLayout>
  );
}
