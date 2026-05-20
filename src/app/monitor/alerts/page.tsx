"use client";

import { useState } from "react";
import {
  Search,
  Filter,
  TrendingUp,
  TrendingDown,
  Minus,
  MoreHorizontal,
  Bell,
  BellOff,
  CheckCircle,
  AlertTriangle,
  Clock,
  ChevronDown,
  Calendar,
  Download,
} from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";
import { cn } from "@/lib/utils";
import { SEVERITY_COLORS } from "@/lib/types";
import type { AlertSeverity, AlertStatus, AlertType } from "@/lib/types";

interface Alert {
  id: string;
  type: AlertType;
  severity: AlertSeverity;
  status: AlertStatus;
  title: string;
  message: string;
  siteId: string;
  siteName: string;
  createdAt: string;
  acknowledgedAt?: string;
  resolvedAt?: string;
}

const mockAlerts: Alert[] = [
  {
    id: "1",
    type: "RANK_DROP",
    severity: "P1",
    status: "NEW",
    title: "关键词排名大幅下跌",
    message: "「best seo tools」排名从 #5 下跌至 #18，跌幅超过 10 位",
    siteId: "1",
    siteName: "SEOToolsHub",
    createdAt: "2026-05-16 08:30",
  },
  {
    id: "2",
    type: "RANK_LOSS",
    severity: "P2",
    status: "NEW",
    title: "关键词跌出 Top 10",
    message: "「free vpn」排名跌出 Top 10，当前排名 #12",
    siteId: "1",
    siteName: "SEOToolsHub",
    createdAt: "2026-05-16 06:15",
  },
  {
    id: "3",
    type: "BACKLINK_LOST",
    severity: "P2",
    status: "ACKNOWLEDGED",
    title: "重要外链丢失",
    message: "来自 daohub.com (DR: 78) 的外链已失效",
    siteId: "2",
    siteName: "VPNMaster",
    createdAt: "2026-05-15 22:00",
    acknowledgedAt: "2026-05-16 09:00",
  },
  {
    id: "4",
    type: "TRAFFIC_DROP",
    severity: "P3",
    status: "NEW",
    title: "有机流量下降",
    message: "过去 7 天有机流量较上周下降 15%",
    siteId: "1",
    siteName: "SEOToolsHub",
    createdAt: "2026-05-15 18:30",
  },
  {
    id: "5",
    type: "TECHNICAL_ISSUE",
    severity: "P3",
    status: "RESOLVED",
    title: "页面加载速度变慢",
    message: "Core Web Vitals LCP 指标变差，超过 2.5s 阈值",
    siteId: "1",
    siteName: "SEOToolsHub",
    createdAt: "2026-05-14 10:00",
    acknowledgedAt: "2026-05-14 11:30",
    resolvedAt: "2026-05-14 15:00",
  },
  {
    id: "6",
    type: "CONTENT_OUTDATED",
    severity: "P4",
    status: "IGNORED",
    title: "内容需要更新",
    message: "「2024 SEO Guide」内容已超过 6 个月未更新",
    siteId: "1",
    siteName: "SEOToolsHub",
    createdAt: "2026-05-10 09:00",
  },
];

const alertTypeLabels: Record<AlertType, string> = {
  RANK_DROP: "排名下跌",
  RANK_LOSS: "排名丢失",
  TRAFFIC_DROP: "流量下降",
  BACKLINK_LOST: "外链丢失",
  BACKLINK_GAIN: "新外链",
  TECHNICAL_ISSUE: "技术问题",
  CONTENT_OUTDATED: "内容过期",
  CWV_DEGRADED: "性能下降",
};

export default function AlertsPage() {
  const [statusFilter, setStatusFilter] = useState<AlertStatus | "ALL">("ALL");
  const [severityFilter, setSeverityFilter] = useState<AlertSeverity | "ALL">("ALL");
  const [siteFilter, setSiteFilter] = useState<string>("ALL");
  const [expandedAlert, setExpandedAlert] = useState<string | null>(null);

  const filteredAlerts = mockAlerts.filter((alert) => {
    const matchesStatus = statusFilter === "ALL" || alert.status === statusFilter;
    const matchesSeverity = severityFilter === "ALL" || alert.severity === severityFilter;
    const matchesSite = siteFilter === "ALL" || alert.siteId === siteFilter;
    return matchesStatus && matchesSeverity && matchesSite;
  });

  const newCount = mockAlerts.filter((a) => a.status === "NEW").length;
  const acknowledgedCount = mockAlerts.filter((a) => a.status === "ACKNOWLEDGED").length;

  const getAlertIcon = (type: AlertType) => {
    switch (type) {
      case "RANK_DROP":
      case "RANK_LOSS":
        return <TrendingDown className="w-5 h-5" />;
      case "TRAFFIC_DROP":
        return <TrendingDown className="w-5 h-5" />;
      case "BACKLINK_LOST":
      case "BACKLINK_GAIN":
        return <AlertTriangle className="w-5 h-5" />;
      case "TECHNICAL_ISSUE":
        return <AlertTriangle className="w-5 h-5" />;
      case "CONTENT_OUTDATED":
        return <Clock className="w-5 h-5" />;
      case "CWV_DEGRADED":
        return <AlertTriangle className="w-5 h-5" />;
      default:
        return <Bell className="w-5 h-5" />;
    }
  };

  return (
    <ContentLayout>
      <div className="space-y-6">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold text-gray-900">告警中心</h1>
            {newCount > 0 && (
              <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                {newCount} 未读
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
              <Download className="w-4 h-4" />
              导出
            </button>
            <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90">
              <Bell className="w-4 h-4" />
              配置告警规则
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">新告警</p>
                    <p className="text-2xl font-bold text-red-600">{newCount}</p>
                  </div>
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                    <Bell className="w-5 h-5 text-red-600" />
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">已确认</p>
                    <p className="text-2xl font-bold text-yellow-600">{acknowledgedCount}</p>
                  </div>
                  <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                    <Clock className="w-5 h-5 text-yellow-600" />
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">本月告警</p>
                    <p className="text-2xl font-bold text-gray-900">{mockAlerts.length}</p>
                  </div>
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-gray-600" />
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">解决率</p>
                    <p className="text-2xl font-bold text-green-600">83%</p>
                  </div>
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-3">
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value as AlertStatus | "ALL")}
                      className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="ALL">全部状态</option>
                      <option value="NEW">新告警</option>
                      <option value="ACKNOWLEDGED">已确认</option>
                      <option value="RESOLVED">已解决</option>
                      <option value="IGNORED">已忽略</option>
                    </select>
                    <select
                      value={severityFilter}
                      onChange={(e) => setSeverityFilter(e.target.value as AlertSeverity | "ALL")}
                      className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="ALL">全部级别</option>
                      <option value="P1">P1 紧急</option>
                      <option value="P2">P2 高</option>
                      <option value="P3">P3 中</option>
                      <option value="P4">P4 低</option>
                    </select>
                    <select
                      value={siteFilter}
                      onChange={(e) => setSiteFilter(e.target.value)}
                      className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="ALL">全部站点</option>
                      <option value="1">SEOToolsHub</option>
                      <option value="2">VPNMaster</option>
                    </select>
                  </div>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="搜索告警..."
                      className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 w-64"
                    />
                  </div>
                </div>
              </div>

              <div className="divide-y divide-gray-100">
                {filteredAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={cn(
                      "p-4 hover:bg-gray-50 transition-colors",
                      alert.status === "NEW" && "bg-red-50/30"
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0",
                          alert.severity === "P1" && "bg-red-100 text-red-600",
                          alert.severity === "P2" && "bg-orange-100 text-orange-600",
                          alert.severity === "P3" && "bg-yellow-100 text-yellow-600",
                          alert.severity === "P4" && "bg-blue-100 text-blue-600"
                        )}
                      >
                        {getAlertIcon(alert.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-medium text-gray-900">{alert.title}</h3>
                              <span
                                className={cn(
                                  "px-2 py-0.5 text-xs font-medium rounded border",
                                  SEVERITY_COLORS[alert.severity]
                                )}
                              >
                                {alert.severity}
                              </span>
                              <span
                                className={cn(
                                  "px-2 py-0.5 text-xs font-medium rounded",
                                  alert.status === "NEW" && "bg-red-100 text-red-700",
                                  alert.status === "ACKNOWLEDGED" && "bg-yellow-100 text-yellow-700",
                                  alert.status === "RESOLVED" && "bg-green-100 text-green-700",
                                  alert.status === "IGNORED" && "bg-gray-100 text-gray-500"
                                )}
                              >
                                {alert.status === "NEW" && "新"}
                                {alert.status === "ACKNOWLEDGED" && "已确认"}
                                {alert.status === "RESOLVED" && "已解决"}
                                {alert.status === "IGNORED" && "已忽略"}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{alert.message}</p>
                            <div className="flex items-center gap-4 text-xs text-gray-400">
                              <span className="flex items-center gap-1">
                                <Bell className="w-3 h-3" />
                                {alert.siteName}
                              </span>
                              <span>{alertTypeLabels[alert.type]}</span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {alert.createdAt}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {alert.status === "NEW" && (
                              <>
                                <button className="px-3 py-1 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
                                  确认
                                </button>
                                <button className="px-3 py-1 text-sm bg-primary text-white rounded-lg hover:bg-primary/90">
                                  处理
                                </button>
                              </>
                            )}
                            {alert.status === "ACKNOWLEDGED" && (
                              <button className="px-3 py-1 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
                                标记已解决
                              </button>
                            )}
                            <button
                              onClick={() =>
                                setExpandedAlert(
                                  expandedAlert === alert.id ? null : alert.id
                                )
                              }
                              className="p-1 hover:bg-gray-100 rounded"
                            >
                              <ChevronDown
                                className={cn(
                                  "w-4 h-4 text-gray-400 transition-transform",
                                  expandedAlert === alert.id && "rotate-180"
                                )}
                              />
                            </button>
                          </div>
                        </div>

                        {expandedAlert === alert.id && (
                          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <p className="text-gray-400 mb-1">告警ID</p>
                                <p className="font-mono text-gray-700">{alert.id}</p>
                              </div>
                              <div>
                                <p className="text-gray-400 mb-1">站点ID</p>
                                <p className="font-mono text-gray-700">{alert.siteId}</p>
                              </div>
                              {alert.acknowledgedAt && (
                                <div>
                                  <p className="text-gray-400 mb-1">确认时间</p>
                                  <p className="text-gray-700">{alert.acknowledgedAt}</p>
                                </div>
                              )}
                              {alert.resolvedAt && (
                                <div>
                                  <p className="text-gray-400 mb-1">解决时间</p>
                                  <p className="text-gray-700">{alert.resolvedAt}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentLayout>
  );
}