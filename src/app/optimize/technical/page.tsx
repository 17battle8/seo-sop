"use client";

import { useState } from "react";
import { ContentLayout } from "@/components/ContentLayout";

export default function TechnicalPage() {
  const [technicalIssues] = useState([
    {
      id: "1",
      title: "Robots.txt",
      status: "✓",
      description: "正确配置",
      severity: "正常",
    },
    {
      id: "2",
      title: "Sitemap.xml",
      status: "✓",
      description: "已提交",
      severity: "正常",
    },
    {
      id: "3",
      title: "SSL证书",
      status: "✓",
      description: "已启用HTTPS",
      severity: "正常",
    },
    {
      id: "4",
      title: "核心网页指标",
      status: "⚠",
      description: "需要改进",
      severity: "警告",
    },
  ]);

  return (
    <ContentLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">技术SEO</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {technicalIssues.map((issue) => (
          <div
            key={issue.id}
            className="bg-white rounded-lg border border-gray-200 p-6"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-bold text-gray-900 mb-1">{issue.title}</h3>
                <p className="text-sm text-gray-600">{issue.description}</p>
              </div>
              <span className="text-2xl">{issue.status}</span>
            </div>
            <div className="inline-block px-2 py-1 text-xs rounded">
              {issue.severity === "正常" ? (
                <span className="bg-green-100 text-green-700">{issue.severity}</span>
              ) : (
                <span className="bg-yellow-100 text-yellow-700">
                  {issue.severity}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </ContentLayout>
  );
}
