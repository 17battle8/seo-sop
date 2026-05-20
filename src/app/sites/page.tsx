"use client";

import { useState } from "react";
import {
  Plus,
  Search,
  Globe,
  MoreHorizontal,
  ExternalLink,
  TrendingUp,
  TrendingDown,
  FileText,
  AlertTriangle,
  Settings,
  ChevronRight,
  BarChart3,
} from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";
import { cn } from "@/lib/utils";

interface Site {
  id: string;
  name: string;
  domain: string;
  status: "ACTIVE" | "PAUSED" | "SOLD";
  language: string;
  targetCountries: string[];
  monetizationModes: string[];
  keywordsCount: number;
  pagesCount: number;
  organicTraffic?: number;
  avgRank?: number;
  alertCount: number;
  createdAt: string;
}

const mockSites: Site[] = [
  {
    id: "1",
    name: "SEOToolsHub",
    domain: "seotoolshub.com",
    status: "ACTIVE",
    language: "English",
    targetCountries: ["US", "UK", "CA"],
    monetizationModes: ["ADS", "AFFILIATE"],
    keywordsCount: 342,
    pagesCount: 156,
    organicTraffic: 125000,
    avgRank: 18.5,
    alertCount: 3,
    createdAt: "2025-08-15",
  },
  {
    id: "2",
    name: "VPNMaster",
    domain: "vpnmaster.pro",
    status: "ACTIVE",
    language: "English",
    targetCountries: ["US", "AU", "DE"],
    monetizationModes: ["AFFILIATE"],
    keywordsCount: 189,
    pagesCount: 78,
    organicTraffic: 89000,
    avgRank: 22.3,
    alertCount: 1,
    createdAt: "2025-10-20",
  },
  {
    id: "3",
    name: "AIToolsHub",
    domain: "aitoolshub.io",
    status: "ACTIVE",
    language: "English",
    targetCountries: ["US", "UK"],
    monetizationModes: ["ADS"],
    keywordsCount: 256,
    pagesCount: 112,
    organicTraffic: 156000,
    avgRank: 12.8,
    alertCount: 0,
    createdAt: "2025-06-10",
  },
  {
    id: "4",
    name: "PDFToolsOnline",
    domain: "pdftoolsonline.com",
    status: "PAUSED",
    language: "English",
    targetCountries: ["US"],
    monetizationModes: ["ADS", "SAAS"],
    keywordsCount: 67,
    pagesCount: 34,
    organicTraffic: 12000,
    avgRank: 35.6,
    alertCount: 5,
    createdAt: "2025-12-01",
  },
];

export default function SitesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | Site["status"]>("ALL");

  const filteredSites = mockSites.filter((site) => {
    const matchesSearch =
      site.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      site.domain.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || site.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalStats = {
    sites: mockSites.length,
    totalKeywords: mockSites.reduce((sum, s) => sum + s.keywordsCount, 0),
    totalPages: mockSites.reduce((sum, s) => sum + s.pagesCount, 0),
    totalTraffic: mockSites.reduce((sum, s) => sum + (s.organicTraffic || 0), 0),
    totalAlerts: mockSites.reduce((sum, s) => sum + s.alertCount, 0),
  };

  return (
    <ContentLayout>
      <div className="space-y-6">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold text-gray-900">站点管理</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90">
              <Plus className="w-4 h-4" />
              添加站点
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">站点总数</p>
                    <p className="text-2xl font-bold text-gray-900">{totalStats.sites}</p>
                  </div>
                  <Globe className="w-8 h-8 text-gray-300" />
                </div>
              </div>
              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">关键词总数</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {totalStats.totalKeywords}
                    </p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-gray-300" />
                </div>
              </div>
              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">内容页面</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {totalStats.totalPages}
                    </p>
                  </div>
                  <FileText className="w-8 h-8 text-gray-300" />
                </div>
              </div>
              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">有机流量</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {(totalStats.totalTraffic / 1000).toFixed(0)}K
                    </p>
                  </div>
                  <BarChart3 className="w-8 h-8 text-gray-300" />
                </div>
              </div>
              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">待处理告警</p>
                    <p className="text-2xl font-bold text-red-600">
                      {totalStats.totalAlerts}
                    </p>
                  </div>
                  <AlertTriangle className="w-8 h-8 text-red-300" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索站点..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div className="flex items-center gap-2">
                {(["ALL", "ACTIVE", "PAUSED", "SOLD"] as const).map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={cn(
                      "px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                      statusFilter === status
                        ? "bg-primary text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    )}
                  >
                    {status === "ALL" ? "全部" : status === "ACTIVE" ? "活跃" : status === "PAUSED" ? "暂停" : "已出售"}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredSites.map((site) => (
                <SiteCard key={site.id} site={site} />
              ))}
              <button className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-gray-200 rounded-xl hover:border-primary/50 hover:bg-primary/5 transition-colors">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                  <Plus className="w-8 h-8 text-gray-400" />
                </div>
                <span className="text-gray-500 font-medium">添加新站点</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </ContentLayout>
  );
}

function SiteCard({ site }: { site: Site }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
            <Globe className="w-6 h-6 text-primary" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-gray-900">{site.name}</h3>
              <span
                className={cn(
                  "px-2 py-0.5 text-xs font-medium rounded-full",
                  site.status === "ACTIVE" && "bg-green-100 text-green-700",
                  site.status === "PAUSED" && "bg-yellow-100 text-yellow-700",
                  site.status === "SOLD" && "bg-gray-100 text-gray-500"
                )}
              >
                {site.status === "ACTIVE" ? "活跃" : site.status === "PAUSED" ? "暂停" : "已出售"}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>{site.domain}</span>
              <ExternalLink className="w-3 h-3" />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Settings className="w-4 h-4 text-gray-400" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <MoreHorizontal className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-4">
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <p className="text-lg font-semibold text-gray-900">{site.keywordsCount}</p>
          <p className="text-xs text-gray-500">关键词</p>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <p className="text-lg font-semibold text-gray-900">{site.pagesCount}</p>
          <p className="text-xs text-gray-500">页面</p>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <p className="text-lg font-semibold text-gray-900">
            {site.organicTraffic ? `${(site.organicTraffic / 1000).toFixed(0)}K` : "-"}
          </p>
          <p className="text-xs text-gray-500">有机流量</p>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <p className="text-lg font-semibold text-gray-900">
            {site.avgRank ? site.avgRank.toFixed(1) : "-"}
          </p>
          <p className="text-xs text-gray-500">平均排名</p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center gap-3">
          {site.monetizationModes.map((mode) => (
            <span
              key={mode}
              className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
            >
              {mode}
            </span>
          ))}
          <span className="text-xs text-gray-400">
            {site.targetCountries.join(", ")}
          </span>
        </div>
        <div className="flex items-center gap-3">
          {site.alertCount > 0 && (
            <span className="flex items-center gap-1 text-xs text-red-600">
              <AlertTriangle className="w-3 h-3" />
              {site.alertCount} 告警
            </span>
          )}
          <button className="flex items-center gap-1 text-sm text-primary hover:underline">
            查看详情
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}