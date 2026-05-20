"use client";

import { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  ExternalLink,
  TrendingUp,
  TrendingDown,
  MoreHorizontal,
  Globe,
  ChevronRight,
  AlertTriangle,
} from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";
import { cn } from "@/lib/utils";

interface Competitor {
  id: string;
  domain: string;
  dr?: number;
  organicTraffic?: number;
  pageCount?: number;
  lastAnalyzed?: string;
  commonKeywords: number;
  opportunityKeywords: number;
  competitionKeywords: number;
}

const mockCompetitors: Competitor[] = [
  {
    id: "1",
    domain: "semrush.com",
    dr: 91,
    organicTraffic: 52000000,
    pageCount: 1250000,
    lastAnalyzed: "2026-05-15",
    commonKeywords: 342,
    opportunityKeywords: 89,
    competitionKeywords: 156,
  },
  {
    id: "2",
    domain: "ahrefs.com",
    dr: 89,
    organicTraffic: 48000000,
    pageCount: 980000,
    lastAnalyzed: "2026-05-15",
    commonKeywords: 298,
    opportunityKeywords: 67,
    competitionKeywords: 134,
  },
  {
    id: "3",
    domain: "moz.com",
    dr: 87,
    organicTraffic: 12000000,
    pageCount: 450000,
    lastAnalyzed: "2026-05-14",
    commonKeywords: 189,
    opportunityKeywords: 45,
    competitionKeywords: 78,
  },
  {
    id: "4",
    domain: "seowerk.net",
    dr: 52,
    organicTraffic: 850000,
    pageCount: 12000,
    lastAnalyzed: "2026-05-13",
    commonKeywords: 56,
    opportunityKeywords: 34,
    competitionKeywords: 12,
  },
];

export default function CompetitorsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCompetitor, setSelectedCompetitor] = useState<Competitor | null>(null);

  const filteredCompetitors = mockCompetitors.filter((c) =>
    c.domain.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ContentLayout>
      <div className="space-y-6">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold text-gray-900">竞品分析</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90">
              <Plus className="w-4 h-4" />
              添加竞品
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <div className="bg-white rounded-xl border border-gray-200 mb-6">
                  <div className="p-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-gray-900">竞品列表</h3>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          placeholder="搜索竞品..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {filteredCompetitors.map((competitor) => (
                      <div
                        key={competitor.id}
                        className={cn(
                          "p-4 hover:bg-gray-50 cursor-pointer transition-colors",
                          selectedCompetitor?.id === competitor.id && "bg-primary/5"
                        )}
                        onClick={() => setSelectedCompetitor(competitor)}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                              <Globe className="w-5 h-5 text-gray-400" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="font-medium text-gray-900">
                                  {competitor.domain}
                                </h4>
                                <ExternalLink className="w-3 h-3 text-gray-400" />
                              </div>
                              <p className="text-sm text-gray-500">
                                DR: {competitor.dr} | 有机流量:{" "}
                                {(competitor.organicTraffic! / 1000000).toFixed(1)}M
                              </p>
                            </div>
                          </div>
                          <button className="p-1 hover:bg-gray-100 rounded">
                            <MoreHorizontal className="w-4 h-4 text-gray-400" />
                          </button>
                        </div>
                        <div className="grid grid-cols-3 gap-4 mt-4">
                          <div className="text-center p-2 bg-gray-50 rounded-lg">
                            <p className="text-lg font-semibold text-gray-900">
                              {competitor.commonKeywords}
                            </p>
                            <p className="text-xs text-gray-500">共同关键词</p>
                          </div>
                          <div className="text-center p-2 bg-green-50 rounded-lg">
                            <p className="text-lg font-semibold text-green-600">
                              {competitor.opportunityKeywords}
                            </p>
                            <p className="text-xs text-gray-500">机会词</p>
                          </div>
                          <div className="text-center p-2 bg-red-50 rounded-lg">
                            <p className="text-lg font-semibold text-red-600">
                              {competitor.competitionKeywords}
                            </p>
                            <p className="text-xs text-gray-500">竞争词</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-1">
                {selectedCompetitor ? (
                  <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                        <Globe className="w-6 h-6 text-gray-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {selectedCompetitor.domain}
                        </h3>
                        <p className="text-sm text-gray-500">
                          最后分析: {selectedCompetitor.lastAnalyzed}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4 mb-6">
                      <div className="flex justify-between items-center py-2 border-b border-gray-100">
                        <span className="text-gray-500">Domain Rating</span>
                        <span className="font-semibold text-gray-900">
                          {selectedCompetitor.dr}
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-gray-100">
                        <span className="text-gray-500">有机流量</span>
                        <span className="font-semibold text-gray-900">
                          {(selectedCompetitor.organicTraffic! / 1000000).toFixed(1)}M
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-gray-100">
                        <span className="text-gray-500">页面数量</span>
                        <span className="font-semibold text-gray-900">
                          {(selectedCompetitor.pageCount! / 1000).toFixed(0)}K
                        </span>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-medium text-gray-900 mb-3">关键词重叠分析</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between p-2 bg-green-50 rounded-lg">
                          <div className="flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-green-500" />
                            <span className="text-sm text-gray-700">机会词</span>
                          </div>
                          <span className="font-semibold text-green-600">
                            {selectedCompetitor.opportunityKeywords}
                          </span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-yellow-50 rounded-lg">
                          <div className="flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-yellow-500" />
                            <span className="text-sm text-gray-700">竞争词</span>
                          </div>
                          <span className="font-semibold text-yellow-600">
                            {selectedCompetitor.competitionKeywords}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <button className="w-full flex items-center justify-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90">
                        查看详情
                        <ChevronRight className="w-4 h-4" />
                      </button>
                      <button className="w-full flex items-center justify-center gap-2 border border-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50">
                        刷新数据
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white rounded-xl border border-gray-200 p-6 text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Search className="w-8 h-8 text-gray-300" />
                    </div>
                    <p className="text-gray-500">选择左侧竞品查看详情</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentLayout>
  );
}