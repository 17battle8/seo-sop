"use client";

import Link from "next/link";
import {
  Plus,
  Search,
  FileText,
  TrendingUp,
  Bell,
  AlertTriangle,
} from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";

export default function HomePage() {
  return (
    <ContentLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">仪表板</h1>
            <p className="text-gray-500 mt-1">这是你的 SEO 工作流概览</p>
          </div>
          <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90">
            <Plus className="w-4 h-4" />
            新建项目
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="追踪关键词"
            value="1,234"
            change="+12"
            trend="up"
            icon={Search}
          />
          <StatCard
            title="进行中任务"
            value="23"
            change="-3"
            trend="down"
            icon={FileText}
          />
          <StatCard
            title="平均排名"
            value="18.5"
            change="+2.3"
            trend="up"
            icon={TrendingUp}
          />
          <StatCard
            title="待处理告警"
            value="5"
            change="+2"
            trend="down"
            icon={AlertTriangle}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">最近活动</h3>
            <div className="space-y-4">
              <ActivityItem
                title="关键词排名上升"
                description="SEO Tools 排名从 #15 上升到 #8"
                time="2小时前"
              />
              <ActivityItem
                title="新内容任务创建"
                description="「最佳SEO工具推荐」内容任务已创建"
                time="5小时前"
              />
              <ActivityItem
                title="竞品分析完成"
                description="semrush.com 竞品分析报告已生成"
                time="昨天"
              />
              <ActivityItem
                title="告警已解决"
                description="「best free vpn」排名下跌告警已标记为已解决"
                time="2天前"
              />
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">快捷操作</h3>
            <div className="grid grid-cols-2 gap-3">
              <QuickAction
                icon={Plus}
                title="添加Idea"
                href="/requirements/new"
              />
              <QuickAction
                icon={Search}
                title="关键词研究"
                href="/research/keywords/new"
              />
              <QuickAction
                icon={FileText}
                title="创建内容任务"
                href="/build/tasks/new"
              />
              <QuickAction
                icon={Bell}
                title="配置告警"
                href="/settings/alerts"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">排名趋势</h3>
            <div className="h-64 flex items-center justify-center text-gray-400">
              排名趋势图表区域
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Top 关键词</h3>
            <div className="space-y-3">
              <KeywordItem keyword="best seo tools" rank={3} change={2} />
              <KeywordItem keyword="free vpn" rank={8} change={-1} />
              <KeywordItem keyword="keyword research" rank={12} change={5} />
              <KeywordItem keyword="ai writing tools" rank={15} change={0} />
              <KeywordItem keyword="backlink checker" rank={22} change={-3} />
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
  change,
  trend,
  icon: Icon,
}: {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  icon: React.ElementType;
}) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-gray-500">{title}</span>
        <Icon className="w-5 h-5 text-gray-400" />
      </div>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-bold text-gray-900">{value}</span>
        <span
          className={`text-sm font-medium ${
            trend === "up" ? "text-green-600" : "text-red-600"
          }`}
        >
          {change}
        </span>
      </div>
    </div>
  );
}

function ActivityItem({
  title,
  description,
  time,
}: {
  title: string;
  description: string;
  time: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
      <div className="flex-1">
        <p className="font-medium text-gray-900">{title}</p>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      <span className="text-xs text-gray-400">{time}</span>
    </div>
  );
}

function QuickAction({
  icon: Icon,
  title,
  href,
}: {
  icon: React.ElementType;
  title: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-primary/50 transition-colors"
    >
      <Icon className="w-4 h-4 text-primary" />
      <span className="text-sm font-medium text-gray-700">{title}</span>
    </Link>
  );
}

function KeywordItem({
  keyword,
  rank,
  change,
}: {
  keyword: string;
  rank: number;
  change: number;
}) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
      <div>
        <p className="font-medium text-gray-900">{keyword}</p>
        <p className="text-xs text-gray-500">#{rank}</p>
      </div>
      <span
        className={`text-sm font-medium ${
          change > 0 ? "text-green-600" : change < 0 ? "text-red-600" : "text-gray-400"
        }`}
      >
        {change > 0 ? `+${change}` : change}
      </span>
    </div>
  );
}