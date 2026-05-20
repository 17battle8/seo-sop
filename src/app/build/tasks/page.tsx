"use client";

import { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  FileText,
  Clock,
  CheckCircle,
  Edit,
  Send,
  Archive,
  ChevronRight,
  Target,
  List,
  Calendar,
  User,
} from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";
import { cn } from "@/lib/utils";
import { STATUS_COLORS, INTENT_LABELS } from "@/lib/types";
import type { ContentTaskStatus, SearchIntent } from "@/lib/types";

interface ContentTask {
  id: string;
  title: string;
  targetKeyword: string;
  secondaryKeywords: string[];
  searchIntent?: SearchIntent;
  targetWordCount?: number;
  actualWordCount?: number;
  status: ContentTaskStatus;
  qualityScore?: number;
  seoScore?: number;
  deadline?: string;
  siteName: string;
  createdAt: string;
  updatedAt: string;
}

const mockTasks: ContentTask[] = [
  {
    id: "1",
    title: "Best SEO Tools in 2026: Complete Guide",
    targetKeyword: "best seo tools",
    secondaryKeywords: ["seo software", "seo platform"],
    searchIntent: "COMMERCIAL",
    targetWordCount: 3500,
    actualWordCount: 3200,
    status: "IN_PROGRESS",
    qualityScore: 85,
    seoScore: 78,
    deadline: "2026-05-20",
    siteName: "SEOToolsHub",
    createdAt: "2026-05-15",
    updatedAt: "2026-05-16",
  },
  {
    id: "2",
    title: "Free VPN Services: Top 10 Picks",
    targetKeyword: "free vpn",
    secondaryKeywords: ["best free vpn", "free vpn app"],
    searchIntent: "COMMERCIAL",
    targetWordCount: 4000,
    status: "TODO",
    siteName: "VPNMaster",
    createdAt: "2026-05-14",
    updatedAt: "2026-05-14",
  },
  {
    id: "3",
    title: "Keyword Research Guide for Beginners",
    targetKeyword: "keyword research tool",
    secondaryKeywords: ["how to do keyword research", "keyword research strategies"],
    searchIntent: "INFORMATIONAL",
    targetWordCount: 2800,
    actualWordCount: 2900,
    status: "REVIEW",
    qualityScore: 92,
    seoScore: 88,
    deadline: "2026-05-18",
    siteName: "SEOToolsHub",
    createdAt: "2026-05-10",
    updatedAt: "2026-05-16",
  },
  {
    id: "4",
    title: "AI Writing Tools Comparison 2026",
    targetKeyword: "ai writing assistant",
    secondaryKeywords: ["best ai writer", "ai content generator"],
    searchIntent: "COMMERCIAL",
    targetWordCount: 4500,
    actualWordCount: 4500,
    status: "PUBLISHED",
    qualityScore: 95,
    seoScore: 92,
    siteName: "AIToolsHub",
    createdAt: "2026-05-05",
    updatedAt: "2026-05-12",
  },
  {
    id: "5",
    title: "Backlink Checker Tools Review",
    targetKeyword: "backlink checker free",
    secondaryKeywords: ["free backlink analysis", "backlink tracker"],
    searchIntent: "COMMERCIAL",
    targetWordCount: 3200,
    status: "TODO",
    siteName: "SEOToolsHub",
    createdAt: "2026-05-13",
    updatedAt: "2026-05-13",
  },
];

const columns: { id: ContentTaskStatus; title: string; color: string }[] = [
  { id: "TODO", title: "待写作", color: "bg-gray-100 border-gray-200" },
  { id: "IN_PROGRESS", title: "写作中", color: "bg-blue-100 border-blue-200" },
  { id: "REVIEW", title: "待审核", color: "bg-yellow-100 border-yellow-200" },
  { id: "PUBLISHED", title: "已发布", color: "bg-green-100 border-green-200" },
];

export default function ContentTasksPage() {
  const [viewMode, setViewMode] = useState<"kanban" | "list">("kanban");
  const [searchQuery, setSearchQuery] = useState("");
  const [siteFilter, setSiteFilter] = useState<string>("ALL");

  const filteredTasks = mockTasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.targetKeyword.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSite = siteFilter === "ALL" || task.siteName === siteFilter;
    return matchesSearch && matchesSite;
  });

  const tasksByStatus = columns.reduce((acc, col) => {
    acc[col.id] = filteredTasks.filter((t) => t.status === col.id);
    return acc;
  }, {} as Record<ContentTaskStatus, ContentTask[]>);

  const stats = {
    total: mockTasks.length,
    inProgress: mockTasks.filter((t) => t.status === "IN_PROGRESS").length,
    review: mockTasks.filter((t) => t.status === "REVIEW").length,
    published: mockTasks.filter((t) => t.status === "PUBLISHED").length,
  };

  return (
    <ContentLayout>
      <div className="space-y-6">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold text-gray-900">内容任务</h1>
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode("kanban")}
                className={cn(
                  "px-3 py-1 rounded text-sm font-medium transition-colors",
                  viewMode === "kanban"
                    ? "bg-white text-primary shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                )}
              >
                看板
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={cn(
                  "px-3 py-1 rounded text-sm font-medium transition-colors",
                  viewMode === "list"
                    ? "bg-white text-primary shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                )}
              >
                列表
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90">
              <Plus className="w-4 h-4" />
              新建任务
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <StatCard title="总任务" value={stats.total} icon={FileText} />
              <StatCard title="进行中" value={stats.inProgress} icon={Edit} color="blue" />
              <StatCard title="待审核" value={stats.review} icon={Clock} color="yellow" />
              <StatCard title="已发布" value={stats.published} icon={CheckCircle} color="green" />
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索任务..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <select
                value={siteFilter}
                onChange={(e) => setSiteFilter(e.target.value)}
                className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="ALL">全部站点</option>
                <option value="SEOToolsHub">SEOToolsHub</option>
                <option value="VPNMaster">VPNMaster</option>
                <option value="AIToolsHub">AIToolsHub</option>
              </select>
            </div>

            {viewMode === "kanban" ? (
              <div className="grid grid-cols-4 gap-4">
                {columns.map((col) => (
                  <div
                    key={col.id}
                    className={cn(
                      "rounded-xl border-2 p-4 min-h-[500px]",
                      col.color
                    )}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-gray-900">{col.title}</h3>
                      <span className="text-sm text-gray-500">
                        {tasksByStatus[col.id]?.length || 0}
                      </span>
                    </div>
                    <div className="space-y-3">
                      {tasksByStatus[col.id]?.map((task) => (
                        <TaskCard key={task.id} task={task} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50">
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
                        标题
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
                        目标关键词
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
                        状态
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
                        字数
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
                        质量分
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
                        截止日期
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
                        操作
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTasks.map((task) => (
                      <tr key={task.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <p className="font-medium text-gray-900">{task.title}</p>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1">
                            <Target className="w-3 h-3 text-primary" />
                            <span className="text-sm text-gray-700">{task.targetKeyword}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={cn(
                              "px-2 py-1 text-xs font-medium rounded-full",
                              STATUS_COLORS[task.status]
                            )}
                          >
                            {task.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {task.actualWordCount
                            ? `${task.actualWordCount}/${task.targetWordCount}`
                            : task.targetWordCount || "-"}
                        </td>
                        <td className="px-4 py-3">
                          {task.qualityScore ? (
                            <span
                              className={cn(
                                "text-sm font-medium",
                                task.qualityScore >= 90
                                  ? "text-green-600"
                                  : task.qualityScore >= 70
                                  ? "text-yellow-600"
                                  : "text-red-600"
                              )}
                            >
                              {task.qualityScore}
                            </span>
                          ) : (
                            "-"
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {task.deadline || "-"}
                        </td>
                        <td className="px-4 py-3">
                          <button className="text-gray-400 hover:text-gray-600">
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </ContentLayout>
  );
}

function StatCard({
  title,
  value,
  icon: Icon,
  color,
}: {
  title: string;
  value: number;
  icon: React.ElementType;
  color?: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
        <div
          className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center",
            color === "blue" && "bg-blue-100 text-blue-600",
            color === "yellow" && "bg-yellow-100 text-yellow-600",
            color === "green" && "bg-green-100 text-green-600",
            !color && "bg-gray-100 text-gray-600"
          )}
        >
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}

function TaskCard({ task }: { task: ContentTask }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-primary" />
          <span className="text-xs text-gray-500">{task.targetKeyword}</span>
        </div>
        <button className="p-1 hover:bg-gray-100 rounded">
          <MoreHorizontal className="w-4 h-4 text-gray-400" />
        </button>
      </div>
      <h3 className="font-medium text-gray-900 mb-3 line-clamp-2">{task.title}</h3>
      <div className="flex items-center gap-2 mb-3">
        {task.secondaryKeywords.slice(0, 2).map((kw) => (
          <span key={kw} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">
            {kw}
          </span>
        ))}
      </div>
      <div className="flex items-center justify-between text-xs text-gray-400">
        <span className="flex items-center gap-1">
          <List className="w-3 h-3" />
          {task.actualWordCount
            ? `${task.actualWordCount}/${task.targetWordCount}`
            : task.targetWordCount || "待定"}
        </span>
        {task.deadline && (
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {task.deadline}
          </span>
        )}
      </div>
      {task.status === "IN_PROGRESS" && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-gray-500">进度</span>
            <span className="text-primary font-medium">
              {task.actualWordCount && task.targetWordCount
                ? Math.round((task.actualWordCount / task.targetWordCount) * 100)
                : 0}
              %
            </span>
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full"
              style={{
                width: `${
                  task.actualWordCount && task.targetWordCount
                    ? Math.min((task.actualWordCount / task.targetWordCount) * 100, 100)
                    : 0
                }%`,
              }}
            />
          </div>
        </div>
      )}
      {task.status === "PUBLISHED" && (
        <div className="mt-3 pt-3 border-t border-gray-100 flex items-center gap-3">
          {task.qualityScore && (
            <div className="flex items-center gap-1">
              <span className="text-xs text-gray-500">质量</span>
              <span className="text-xs font-medium text-green-600">{task.qualityScore}</span>
            </div>
          )}
          {task.seoScore && (
            <div className="flex items-center gap-1">
              <span className="text-xs text-gray-500">SEO</span>
              <span className="text-xs font-medium text-blue-600">{task.seoScore}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}