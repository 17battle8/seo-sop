"use client";

import { useState } from "react";
import { Bell, Save } from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";

export default function SettingsAlertsPage() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    weeklyReport: true,
    rankingAlerts: true,
    trafficAlerts: true,
    backupAlerts: true,
  });

  const handleChange = (key: keyof typeof settings) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  return (
    <ContentLayout>
      <div className="max-w-2xl space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">告警配置</h1>
          <p className="mt-1 text-sm text-gray-500">配置邮件、报告和关键异常提醒。</p>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-6">
          <h2 className="mb-6 text-xl font-bold text-gray-900">通知设置</h2>
          <div className="space-y-4">
            <ToggleRow
              icon={<Bell className="h-5 w-5 text-gray-400" />}
              title="邮件通知"
              description="接收关键告警的邮件"
              checked={settings.emailNotifications}
              onChange={() => handleChange("emailNotifications")}
            />
            <ToggleRow
              title="周报"
              description="每周接收 SEO 表现周报"
              checked={settings.weeklyReport}
              onChange={() => handleChange("weeklyReport")}
            />
            <ToggleRow
              title="排名告警"
              description="关键词排名大幅下跌时提醒"
              checked={settings.rankingAlerts}
              onChange={() => handleChange("rankingAlerts")}
            />
            <ToggleRow
              title="流量告警"
              description="站点流量异常时提醒"
              checked={settings.trafficAlerts}
              onChange={() => handleChange("trafficAlerts")}
            />
            <ToggleRow
              title="备份告警"
              description="每日数据备份完成提醒"
              checked={settings.backupAlerts}
              onChange={() => handleChange("backupAlerts")}
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-white hover:bg-primary/90">
            <Save className="h-5 w-5" />
            保存设置
          </button>
        </div>
      </div>
    </ContentLayout>
  );
}

function ToggleRow({
  icon,
  title,
  description,
  checked,
  onChange,
}: {
  icon?: React.ReactNode;
  title: string;
  description: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <div className="flex items-center justify-between border-b border-gray-100 pb-4 last:border-0 last:pb-0">
      <div className="flex items-center gap-3">
        {icon}
        <div>
          <p className="font-medium text-gray-900">{title}</p>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
      </div>
      <input type="checkbox" checked={checked} onChange={onChange} className="h-4 w-4" />
    </div>
  );
}
