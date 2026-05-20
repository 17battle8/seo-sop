"use client";

import { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  MoreHorizontal,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Target,
  ChevronRight,
  BarChart3,
  PieChart,
  List,
  Grid3X3,
} from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";
import { cn } from "@/lib/utils";
import { STATUS_COLORS, INTENT_LABELS, COMPETITION_LABELS } from "@/lib/types";
import type { KeywordStatus, SearchIntent, CompetitionLevel } from "@/lib/types";

interface Keyword {
  id: string;
  keyword: string;
  msv?: number;
  kd?: number;
  cpc?: number;
  intent?: SearchIntent;
  competitionLevel?: CompetitionLevel;
  status: KeywordStatus;
  priorityScore?: number;
  clusterId?: string;
  serpFeatures: string[];
  createdAt: string;
}

const mockKeywords: Keyword[] = [
  {
    id: "1",
    keyword: "best seo tools",
    msv: 18500,
    kd: 42,
    cpc: 8.5,
    intent: "COMMERCIAL",
    competitionLevel: "MEDIUM",
    status: "PLANNED",
    priorityScore: 8.5,
    serpFeatures: ["Featured Snippet", "PAA"],
    createdAt: "2026-05-15",
  },
  {
    id: "2",
    keyword: "free vpn",
    msv: 74000,
    kd: 65,
    cpc: 4.2,
    intent: "COMMERCIAL",
    competitionLevel: "HIGH",
    status: "MONITORING",
    priorityScore: 9.2,
    serpFeatures: ["PAA", "Local Pack"],
    createdAt: "2026-05-14",
  },
  {
    id: "3",
    keyword: "keyword research tool",
    msv: 12100,
    kd: 38,
    cpc: 12.3,
    intent: "COMMERCIAL",
    competitionLevel: "MEDIUM",
    status: "PUBLISHED",
    priorityScore: 7.8,
    serpFeatures: ["Featured Snippet"],
    createdAt: "2026-05-13",
  },
  {
    id: "4",
    keyword: "ai writing assistant",
    msv: 8900,
    kd: 35,
    cpc: 6.8,
    intent: "INFORMATIONAL",
    competitionLevel: "LOW",
    status: "UNUSED",
    priorityScore: 6.5,
    serpFeatures: [],
    createdAt: "2026-05-12",
  },
  {
    id: "5",
    keyword: "backlink checker free",
    msv: 14800,
    kd: 45,
    cpc: 9.1,
    intent: "COMMERCIAL",
    competitionLevel: "MEDIUM",
    status: "PLANNED",
    priorityScore: 7.2,
    serpFeatures: ["PAA"],
    createdAt: "2026-05-11",
  },
  {
    id: "6",
    keyword: "website traffic analyzer",
    msv: 6200,
    kd: 28,
    cpc: 7.5,
    intent: "COMMERCIAL",
    competitionLevel: "LOW",
    status: "UNUSED",
    priorityScore: 5.8,
    serpFeatures: ["Featured Snippet", "PAA"],
    createdAt: "2026-05-10",
  },
];

const mockClusters = [
  { id: "1", name: "SEO Tools", pillarKeyword: "best seo tools", keywordCount: 24 },
  { id: "2", name: "VPN Services", pillarKeyword: "free vpn", keywordCount: 18 },
  { id: "3", name: "AI Writing", pillarKeyword: "ai writing assistant", keywordCount: 12 },
  { id: "4", name: "Backlink Analysis", pillarKeyword: "backlink checker free", keywordCount: 15 },
];

export default function KeywordsResearchPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<KeywordStatus | "ALL">("ALL");
  const [intentFilter, setIntentFilter] = useState<SearchIntent | "ALL">("ALL");
  const [showQuickWins, setShowQuickWins] = useState(false);

  const filteredKeywords = mockKeywords.filter((kw) => {
    const matchesSearch = kw.keyword.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || kw.status === statusFilter;
    const matchesIntent = intentFilter === "ALL" || kw.intent === intentFilter;
    const matchesQuickWin = !showQuickWins || (kw.kd && kw.kd < 30 && kw.msv && kw.msv > 5000);
    return matchesSearch && matchesStatus && matchesIntent && matchesQuickWin;
  });

  const stats = {
    totalKeywords: mockKeywords.length,
    totalMsv: mockKeywords.reduce((sum, kw) => sum + (kw.msv || 0), 0),
    avgKd: mockKeywords.reduce((sum, kw) => sum + (kw.kd || 0), 0) / mockKeywords.length,
    quickWins: mockKeywords.filter((kw) => kw.kd && kw.kd < 30 && kw.msv && kw.msv > 5000).length,
  };

  return (
    <ContentLayout>
      <div className="space-y-6">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold text-gray-900">关键词研究</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
              <Upload className="w-4 h-4" />
              导入
            </button>
            <button className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
              <Download className="w-4 h-4" />
              导出
            </button>
            <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90">
              <Plus className="w-4 h-4" />
              添加关键词
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <StatCard
                title="关键词总数"
                value={stats.totalKeywords.toString()}
                icon={Target}
              />
              <StatCard
                title="总搜索量 (MSV)"
                value={(stats.totalMsv / 1000).toFixed(1) + "K"}
                icon={TrendingUp}
              />
              <StatCard
                title="平均难度 (KD)"
                value={stats.avgKd.toFixed(1)}
                icon={BarChart3}
              />
              <StatCard
                title="Quick Wins"
                value={stats.quickWins.toString()}
                subtitle="KD < 30 & MSV > 5K"
                icon={TrendingUp}
                highlight
              />
            </div>

            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="搜索关键词..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary w-64"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as KeywordStatus | "ALL")}
                  className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="ALL">全部状态</option>
                  <option value="UNUSED">未使用</option>
                  <option value="PLANNED">已规划</option>
                  <option value="PUBLISHED">已发布</option>
                  <option value="MONITORING">监控中</option>
                </select>
                <select
                  value={intentFilter}
                  onChange={(e) => setIntentFilter(e.target.value as SearchIntent | "ALL")}
                  className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="ALL">全部意图</option>
                  <option value="INFORMATIONAL">信息型</option>
                  <option value="COMMERCIAL">商业型</option>
                  <option value="TRANSACTIONAL">交易型</option>
                  <option value="NAVIGATIONAL">导航型</option>
                </select>
                <label className="flex items-center gap-2 text-sm text-gray-600">
                  <input
                    type="checkbox"
                    checked={showQuickWins}
                    onChange={(e) => setShowQuickWins(e.target.checked)}
                    className="rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  Quick Wins
                </label>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "p-2 rounded-lg",
                    viewMode === "grid" ? "bg-gray-100 text-primary" : "text-gray-400"
                  )}
                >
                  <Grid3X3 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={cn(
                    "p-2 rounded-lg",
                    viewMode === "list" ? "bg-gray-100 text-primary" : "text-gray-400"
                  )}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="col-span-1 bg-white rounded-xl border border-gray-200 p-4">
                <h3 className="font-medium text-gray-900 mb-4">关键词聚类</h3>
                <div className="space-y-3">
                  {mockClusters.map((cluster) => (
                    <div
                      key={cluster.id}
                      className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 cursor-pointer"
                    >
                      <div>
                        <p className="text-sm font-medium text-gray-700">{cluster.name}</p>
                        <p className="text-xs text-gray-400">{cluster.pillarKeyword}</p>
                      </div>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {cluster.keywordCount}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-span-3">
                {viewMode === "grid" ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredKeywords.map((keyword) => (
                      <KeywordCard key={keyword.id} keyword={keyword} />
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200 bg-gray-50">
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
                            关键词
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
                            MSV
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
                            KD
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
                            CPC
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
                            意图
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
                            状态
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">
                            操作
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredKeywords.map((keyword) => (
                          <tr key={keyword.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="px-4 py-3">
                              <span className="font-medium text-gray-900">{keyword.keyword}</span>
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-600">
                              {keyword.msv?.toLocaleString() || "-"}
                            </td>
                            <td className="px-4 py-3">
                              <DifficultyBadge kd={keyword.kd} />
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-600">
                              {keyword.cpc ? `$${keyword.cpc.toFixed(2)}` : "-"}
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-600">
                              {keyword.intent ? INTENT_LABELS[keyword.intent] : "-"}
                            </td>
                            <td className="px-4 py-3">
                              <span
                                className={cn(
                                  "px-2 py-1 text-xs font-medium rounded-full",
                                  STATUS_COLORS[keyword.status]
                                )}
                              >
                                {keyword.status}
                              </span>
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

            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">关键词优先级矩阵</h3>
              <div className="relative h-80 bg-gray-50 rounded-lg border border-gray-200">
                <div className="absolute inset-4">
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 -rotate-90 text-xs text-gray-400">
                    搜索量 (MSV)
                  </div>
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-xs text-gray-400">
                    关键词难度 (KD)
                  </div>
                  <div className="relative w-full h-full">
                    {filteredKeywords.map((kw, i) => {
                      const x = ((kw.kd || 0) / 100) * 100;
                      const y = 100 - ((kw.msv || 0) / 80000) * 100;
                      return (
                        <div
                          key={kw.id}
                          className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                          style={{ left: `${x}%`, top: `${y}%` }}
                        >
                          <div
                            className={cn(
                              "w-4 h-4 rounded-full border-2 transition-transform hover:scale-150",
                              kw.status === "PLANNED"
                                ? "bg-blue-400 border-blue-500"
                                : kw.status === "PUBLISHED"
                                ? "bg-green-400 border-green-500"
                                : kw.status === "MONITORING"
                                ? "bg-purple-400 border-purple-500"
                                : "bg-gray-300 border-gray-400"
                            )}
                          />
                          <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                              {kw.keyword}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentLayout>
  );
}

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  highlight,
}: {
  title: string;
  value: string;
  subtitle?: string;
  icon: React.ElementType;
  highlight?: boolean;
}) {
  return (
    <div
      className={cn(
        "bg-white rounded-xl border p-4",
        highlight ? "border-primary/50 bg-primary/5" : "border-gray-200"
      )}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-gray-500">{title}</span>
        <Icon className={cn("w-5 h-5", highlight ? "text-primary" : "text-gray-400")} />
      </div>
      <div className="flex items-end justify-between">
        <span className={cn("text-2xl font-bold", highlight ? "text-primary" : "text-gray-900")}>
          {value}
        </span>
        {subtitle && <span className="text-xs text-gray-400">{subtitle}</span>}
      </div>
    </div>
  );
}

function KeywordCard({ keyword }: { keyword: Keyword }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-medium text-gray-900 mb-1">{keyword.keyword}</h3>
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "px-2 py-0.5 text-xs font-medium rounded-full",
                STATUS_COLORS[keyword.status]
              )}
            >
              {keyword.status}
            </span>
            {keyword.intent && (
              <span className="text-xs text-gray-400">
                {INTENT_LABELS[keyword.intent]}
              </span>
            )}
          </div>
        </div>
        <button className="p-1 hover:bg-gray-100 rounded">
          <MoreHorizontal className="w-4 h-4 text-gray-400" />
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <div>
          <p className="text-xs text-gray-400 mb-1">MSV</p>
          <p className="text-sm font-semibold text-gray-900">
            {keyword.msv?.toLocaleString() || "-"}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1">KD</p>
          <DifficultyBadge kd={keyword.kd} />
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1">CPC</p>
          <p className="text-sm font-semibold text-gray-900">
            {keyword.cpc ? `$${keyword.cpc.toFixed(2)}` : "-"}
          </p>
        </div>
      </div>

      {keyword.serpFeatures.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-4">
          {keyword.serpFeatures.map((feature) => (
            <span
              key={feature}
              className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded"
            >
              {feature}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <span className="text-xs text-gray-400">{keyword.createdAt}</span>
        {keyword.priorityScore && (
          <span className="text-sm font-medium text-primary">
            {keyword.priorityScore.toFixed(1)}
          </span>
        )}
      </div>
    </div>
  );
}

function DifficultyBadge({ kd }: { kd?: number }) {
  if (!kd) return <span className="text-sm text-gray-400">-</span>;

  const color =
    kd < 30 ? "text-green-600" : kd < 60 ? "text-yellow-600" : "text-red-600";
  return <span className={`text-sm font-semibold ${color}`}>{kd}</span>;
}