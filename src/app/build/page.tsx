"use client";

import Link from "next/link";
import { ChevronRight, FileChartColumn, ListChecks, PenLine, Plus, Tags } from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";

const buildItems = [
  {
    title: "内容任务",
    href: "/build/tasks",
    description: "管理从调研到发布的内容生产任务。",
    icon: ListChecks,
  },
  {
    title: "内容编辑器",
    href: "/build/editor",
    description: "编写、检查并优化 SEO 内容草稿。",
    icon: PenLine,
  },
  {
    title: "Meta 优化",
    href: "/build/meta",
    description: "统一维护标题、描述和社交分享信息。",
    icon: Tags,
  },
  {
    title: "Schema 生成",
    href: "/build/schema",
    description: "生成结构化数据，提升搜索展示质量。",
    icon: FileChartColumn,
  },
];

export default function BuildPage() {
  return (
    <ContentLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">内容构建</h1>
            <p className="mt-1 text-sm text-gray-500">把调研成果转成内容任务、正文、Meta 和 Schema。</p>
          </div>
          <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary/90">
            <Plus className="h-5 w-5" />
            新建内容
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {buildItems.map((item) => {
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
