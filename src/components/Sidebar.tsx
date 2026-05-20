"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Bell,
  BookOpen,
  ChevronRight,
  FileChartColumn,
  FileSearch,
  FileText,
  Gauge,
  Globe,
  LayoutDashboard,
  Lightbulb,
  Link2,
  ListChecks,
  Megaphone,
  PenLine,
  RefreshCw,
  Search,
  Settings,
  Tags,
  TrendingUp,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarItem {
  title: string;
  href: string;
  icon: React.ReactNode;
  children?: SidebarChildItem[];
}

interface SidebarChildItem {
  title: string;
  href: string;
  icon: React.ReactNode;
}

const sidebarItems: SidebarItem[] = [
  {
    title: "仪表板",
    href: "/dashboard",
    icon: <LayoutDashboard className="w-5 h-5" />,
  },
  {
    title: "需求管理",
    href: "/requirements",
    icon: <Lightbulb className="w-5 h-5" />,
  },
  {
    title: "调研分析",
    href: "/research",
    icon: <Search className="w-5 h-5" />,
    children: [
      { title: "关键词研究", href: "/research/keywords", icon: <Tags className="w-4 h-4" /> },
      { title: "竞品分析", href: "/research/competitors", icon: <FileSearch className="w-4 h-4" /> },
      { title: "SERP 分析", href: "/research/serp", icon: <BarChart3 className="w-4 h-4" /> },
      { title: "内容缺口", href: "/research/content-gap", icon: <FileText className="w-4 h-4" /> },
    ],
  },
  {
    title: "内容构建",
    href: "/build",
    icon: <FileText className="w-5 h-5" />,
    children: [
      { title: "内容任务", href: "/build/tasks", icon: <ListChecks className="w-4 h-4" /> },
      { title: "内容编辑器", href: "/build/editor", icon: <PenLine className="w-4 h-4" /> },
      { title: "Meta 优化", href: "/build/meta", icon: <Tags className="w-4 h-4" /> },
      { title: "Schema 生成", href: "/build/schema", icon: <FileChartColumn className="w-4 h-4" /> },
    ],
  },
  {
    title: "SEO 优化",
    href: "/optimize",
    icon: <TrendingUp className="w-5 h-5" />,
    children: [
      { title: "页面审计", href: "/optimize/audit", icon: <FileSearch className="w-4 h-4" /> },
      { title: "技术 SEO", href: "/optimize/technical", icon: <Wrench className="w-4 h-4" /> },
      { title: "内链优化", href: "/optimize/internal-links", icon: <Link2 className="w-4 h-4" /> },
      { title: "内容刷新", href: "/optimize/refresh", icon: <RefreshCw className="w-4 h-4" /> },
    ],
  },
  {
    title: "监控告警",
    href: "/monitor",
    icon: <Bell className="w-5 h-5" />,
    children: [
      { title: "排名追踪", href: "/monitor/rankings", icon: <TrendingUp className="w-4 h-4" /> },
      { title: "外链分析", href: "/monitor/backlinks", icon: <Link2 className="w-4 h-4" /> },
      { title: "表现报告", href: "/monitor/reports", icon: <FileChartColumn className="w-4 h-4" /> },
      { title: "告警中心", href: "/monitor/alerts", icon: <Megaphone className="w-4 h-4" /> },
    ],
  },
  {
    title: "站点管理",
    href: "/sites",
    icon: <Globe className="w-5 h-5" />,
  },
  {
    title: "知识库",
    href: "/knowledge",
    icon: <BookOpen className="w-5 h-5" />,
  },
  {
    title: "系统设置",
    href: "/settings",
    icon: <Settings className="w-5 h-5" />,
  },
];

function isActivePath(pathname: string, href: string) {
  if (href === "/dashboard") {
    return pathname === "/" || pathname === "/dashboard";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Sidebar() {
  const pathname = usePathname();
  const expandedParentTitles = useMemo(
    () =>
      sidebarItems
        .filter(
          (item) =>
            item.children &&
            (isActivePath(pathname, item.href) ||
              item.children.some((child) => isActivePath(pathname, child.href)))
        )
        .map((item) => item.title),
    [pathname]
  );

  return (
    <aside className="fixed left-0 top-0 z-30 flex h-screen w-64 flex-col border-r border-gray-200 bg-white">
      <div className="flex h-16 items-center border-b border-gray-200 px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg text-primary">
          <Gauge className="h-5 w-5" />
          SEO SOP
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-2">
          {sidebarItems.map((item) => {
            const active = isActivePath(pathname, item.href);
            const expanded = expandedParentTitles.includes(item.title);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex min-w-0 items-center gap-3 rounded-lg px-3 py-2 text-sm transition",
                    active
                      ? "bg-primary/10 font-medium text-primary"
                      : "text-gray-700 hover:bg-gray-100"
                  )}
                >
                  {item.icon}
                  <span className="flex-1 truncate">{item.title}</span>
                  {item.children && (
                    <span className="text-gray-400">
                      <ChevronRight
                        className={cn("h-4 w-4 transition-transform", expanded && "rotate-90")}
                      />
                    </span>
                  )}
                </Link>

                {item.children && expanded && (
                  <ul className="ml-5 mt-1 space-y-1 border-l border-gray-200 pl-2">
                    {item.children.map((child) => {
                      const childActive = isActivePath(pathname, child.href);

                      return (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className={cn(
                              "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition",
                              childActive
                                ? "bg-primary/10 font-medium text-primary"
                                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                            )}
                          >
                            {child.icon}
                            <span className="truncate">{child.title}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
