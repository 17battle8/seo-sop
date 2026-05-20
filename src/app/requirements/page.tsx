"use client";

import { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Lightbulb,
  ChevronRight,
  Calendar,
  Tag,
  ArrowUpDown,
} from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";
import { cn } from "@/lib/utils";
import { STATUS_COLORS } from "@/lib/types";
import type { RequirementStatus, IdeaSource, CompetitionLevel } from "@/lib/types";

interface Idea {
  id: string;
  title: string;
  description?: string;
  source: IdeaSource;
  tags: string[];
  priorityScore?: number;
  createdAt: string;
}

interface Requirement {
  id: string;
  title: string;
  description?: string;
  status: RequirementStatus;
  source: IdeaSource;
  priorityScore?: number;
  targetAudience?: string;
  estimatedMsv?: number;
  competitionLevel?: CompetitionLevel;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

const mockIdeas: Idea[] = [
  {
    id: "1",
    title: "AI写作工具聚合站",
    description: "聚合各类AI写作工具的评测和对比",
    source: "MANUAL",
    tags: ["AI", "工具站"],
    priorityScore: 8.5,
    createdAt: "2026-05-15",
  },
  {
    id: "2",
    title: "免费VPN推荐站",
    description: "针对海外市场的免费VPN推荐",
    source: "COMPETITOR",
    tags: ["VPN", "隐私"],
    priorityScore: 7.2,
    createdAt: "2026-05-14",
  },
  {
    id: "3",
    title: "SEO工具大全",
    description: "收集整理各类SEO工具的使用教程",
    source: "MONITOR",
    tags: ["SEO", "工具站"],
    createdAt: "2026-05-13",
  },
];

const mockRequirements: Requirement[] = [
  {
    id: "1",
    title: "开发图片压缩工具站",
    description: "创建一个提供在线图片压缩服务的工具站",
    status: "EVALUATING",
    source: "MANUAL",
    priorityScore: 8.8,
    targetAudience: "独立开发者、设计师",
    estimatedMsv: 15000,
    competitionLevel: "MEDIUM",
    tags: ["工具站", "图片处理"],
    createdAt: "2026-05-10",
    updatedAt: "2026-05-15",
  },
  {
    id: "2",
    title: "开发SEO分析工具",
    description: "提供关键词分析、竞争对手分析等功能",
    status: "APPROVED",
    source: "MANUAL",
    priorityScore: 9.2,
    targetAudience: "SEO从业者",
    estimatedMsv: 25000,
    competitionLevel: "HIGH",
    tags: ["SEO", "工具站"],
    createdAt: "2026-05-08",
    updatedAt: "2026-05-14",
  },
  {
    id: "3",
    title: "开发PDF工具集",
    description: "合并、分割、压缩PDF的在线工具",
    status: "IN_RESEARCH",
    source: "COMPETITOR",
    priorityScore: 7.5,
    targetAudience: "办公人群",
    estimatedMsv: 30000,
    competitionLevel: "MEDIUM",
    tags: ["PDF", "工具站"],
    createdAt: "2026-05-05",
    updatedAt: "2026-05-12",
  },
  {
    id: "4",
    title: "货币转换器工具",
    description: "多货币实时转换工具",
    status: "COMPLETED",
    source: "MANUAL",
    priorityScore: 6.0,
    targetAudience: "跨境电商从业者",
    estimatedMsv: 8000,
    competitionLevel: "LOW",
    tags: ["金融", "工具站"],
    createdAt: "2026-04-20",
    updatedAt: "2026-05-01",
  },
];

const statusSteps: RequirementStatus[] = [
  "IDEA",
  "EVALUATING",
  "APPROVED",
  "IN_RESEARCH",
  "COMPLETED",
  "ARCHIVED",
];

export default function RequirementsPage() {
  const [view, setView] = useState<"ideas" | "requirements">("ideas");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<RequirementStatus | "ALL">("ALL");
  const [sourceFilter, setSourceFilter] = useState<IdeaSource | "ALL">("ALL");

  const filteredIdeas = mockIdeas.filter((idea) =>
    idea.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredRequirements = mockRequirements.filter((req) => {
    const matchesSearch =
      req.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || req.status === statusFilter;
    const matchesSource = sourceFilter === "ALL" || req.source === sourceFilter;
    return matchesSearch && matchesStatus && matchesSource;
  });

  const getStatusStepIndex = (status: RequirementStatus) => {
    return statusSteps.indexOf(status);
  };

  return (
    <ContentLayout>
      <div className="space-y-6">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold text-gray-900">需求管理</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90">
              <Plus className="w-4 h-4" />
              新建
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setView("ideas")}
                    className={cn(
                      "px-4 py-2 rounded-md text-sm font-medium transition-colors",
                      view === "ideas"
                        ? "bg-white text-primary shadow-sm"
                        : "text-gray-600 hover:text-gray-900"
                    )}
                  >
                    Ideas ({mockIdeas.length})
                  </button>
                  <button
                    onClick={() => setView("requirements")}
                    className={cn(
                      "px-4 py-2 rounded-md text-sm font-medium transition-colors",
                      view === "requirements"
                        ? "bg-white text-primary shadow-sm"
                        : "text-gray-600 hover:text-gray-900"
                    )}
                  >
                    需求 ({mockRequirements.length})
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="搜索..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
                <button className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
                  <Filter className="w-4 h-4" />
                  筛选
                </button>
              </div>
            </div>

            {view === "ideas" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredIdeas.map((idea) => (
                  <IdeaCard key={idea.id} idea={idea} />
                ))}
                <button className="flex flex-col items-center justify-center h-48 border-2 border-dashed border-gray-200 rounded-xl hover:border-primary/50 hover:bg-primary/5 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3">
                    <Plus className="w-6 h-6 text-gray-400" />
                  </div>
                  <span className="text-gray-500">添加新Idea</span>
                </button>
              </div>
            ) : (
              <>
                <div className="bg-white rounded-xl border border-gray-200 mb-6 overflow-hidden">
                  <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                    <h3 className="font-medium text-gray-900">需求状态流转</h3>
                    <button className="text-sm text-primary hover:underline">查看详情</button>
                  </div>
                  <div className="px-6 py-4">
                    <div className="flex items-center">
                      {statusSteps.map((status, index) => (
                        <div key={status} className="flex items-center">
                          <div className="flex flex-col items-center">
                            <div
                              className={cn(
                                "w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium",
                                getStatusStepIndex(status) <=
                                  getStatusStepIndex(
                                    filteredRequirements[0]?.status || "IDEA"
                                  )
                                  ? "bg-primary text-white"
                                  : "bg-gray-100 text-gray-400"
                              )}
                            >
                              {index + 1}
                            </div>
                            <span className="text-xs text-gray-500 mt-1">{status}</span>
                          </div>
                          {index < statusSteps.length - 1 && (
                            <div className="w-16 h-0.5 bg-gray-200 mx-2" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  {filteredRequirements.map((req) => (
                    <RequirementCard key={req.id} requirement={req} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </ContentLayout>
  );
}

function IdeaCard({ idea }: { idea: Idea }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-yellow-500" />
          <span className="text-xs text-gray-500 uppercase">{idea.source}</span>
        </div>
        <button className="p-1 hover:bg-gray-100 rounded">
          <MoreHorizontal className="w-4 h-4 text-gray-400" />
        </button>
      </div>
      <h3 className="font-semibold text-gray-900 mb-2">{idea.title}</h3>
      <p className="text-sm text-gray-500 mb-4 line-clamp-2">
        {idea.description || "暂无描述"}
      </p>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {idea.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
            >
              {tag}
            </span>
          ))}
        </div>
        {idea.priorityScore && (
          <span className="text-sm font-medium text-primary">
            {idea.priorityScore.toFixed(1)}
          </span>
        )}
      </div>
      <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-100 text-xs text-gray-400">
        <Calendar className="w-3 h-3" />
        <span>{idea.createdAt}</span>
      </div>
    </div>
  );
}

function RequirementCard({ requirement }: { requirement: Requirement }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="font-semibold text-gray-900">{requirement.title}</h3>
            <span
              className={cn(
                "px-2 py-1 text-xs font-medium rounded-full",
                STATUS_COLORS[requirement.status]
              )}
            >
              {requirement.status}
            </span>
          </div>
          <p className="text-sm text-gray-500 mb-4">
            {requirement.description || "暂无描述"}
          </p>
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-lg">
          <MoreHorizontal className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <div>
          <p className="text-xs text-gray-400 mb-1">目标用户</p>
          <p className="text-sm font-medium text-gray-700">
            {requirement.targetAudience || "-"}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1">预估月搜索量</p>
          <p className="text-sm font-medium text-gray-700">
            {requirement.estimatedMsv?.toLocaleString() || "-"}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1">竞争度</p>
          <p className="text-sm font-medium text-gray-700">
            {requirement.competitionLevel || "-"}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1">优先级</p>
          <p className="text-sm font-medium text-primary">
            {requirement.priorityScore?.toFixed(1) || "-"}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2">
          {requirement.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-gray-50 text-gray-600 text-xs rounded flex items-center gap-1"
            >
              <Tag className="w-3 h-3" />
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-3 text-xs text-gray-400">
          <span>更新于 {requirement.updatedAt}</span>
          <button className="flex items-center gap-1 text-primary hover:underline">
            查看详情
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}