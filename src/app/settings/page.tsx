"use client";

import { useState } from "react";
import { Save } from "lucide-react";
import { ContentLayout } from "@/components/ContentLayout";

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    siteName: "SEO Tool",
    email: "admin@example.com",
    timezone: "Asia/Shanghai",
    notifications: true,
    language: "zh-CN",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setSettings({
      ...settings,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    });
  };

  return (
    <ContentLayout>
      <div className="max-w-2xl space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">系统设置</h1>
          <p className="mt-1 text-sm text-gray-500">管理系统基础信息、账户和偏好。</p>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-6">
          <h2 className="mb-6 text-xl font-bold text-gray-900">基本设置</h2>

          <div className="space-y-6">
            <Field label="站点名称">
              <input
                type="text"
                name="siteName"
                value={settings.siteName}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary focus:outline-none"
              />
            </Field>
            <Field label="邮箱地址">
              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary focus:outline-none"
              />
            </Field>
            <Field label="时区">
              <select
                name="timezone"
                value={settings.timezone}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary focus:outline-none"
              >
                <option value="Asia/Shanghai">亚洲/上海 (CST)</option>
                <option value="UTC">UTC</option>
                <option value="America/New_York">美国/纽约 (EST)</option>
                <option value="Europe/London">欧洲/伦敦 (GMT)</option>
              </select>
            </Field>
            <Field label="语言">
              <select
                name="language"
                value={settings.language}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary focus:outline-none"
              >
                <option value="zh-CN">简体中文</option>
                <option value="en-US">English</option>
                <option value="zh-TW">繁体中文</option>
              </select>
            </Field>
            <label className="flex items-center gap-3 text-sm text-gray-700">
              <input
                type="checkbox"
                name="notifications"
                checked={settings.notifications}
                onChange={handleChange}
                className="h-4 w-4"
              />
              启用邮件通知
            </label>
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-6">
          <h2 className="mb-6 text-xl font-bold text-gray-900">账户设置</h2>
          <div className="space-y-4">
            <ActionButton title="修改密码" description="更新你的登录密码" />
            <ActionButton title="API 密钥" description="管理第三方服务 API 密钥" />
            <ActionButton title="删除账户" description="永久删除账户和所有数据" danger />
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

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-gray-700">{label}</span>
      {children}
    </label>
  );
}

function ActionButton({ title, description, danger = false }: { title: string; description: string; danger?: boolean }) {
  return (
    <button className={`w-full rounded-lg border border-gray-300 px-4 py-3 text-left hover:bg-gray-50 ${danger ? "text-red-600" : ""}`}>
      <p className={`font-medium ${danger ? "" : "text-gray-900"}`}>{title}</p>
      <p className={`text-sm ${danger ? "" : "text-gray-600"}`}>{description}</p>
    </button>
  );
}
