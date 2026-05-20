export type AlertSeverity = "P1" | "P2" | "P3" | "P4";
export type AlertStatus = "NEW" | "ACKNOWLEDGED" | "RESOLVED" | "IGNORED";
export type AlertType =
  | "RANK_DROP"
  | "RANK_LOSS"
  | "TRAFFIC_DROP"
  | "BACKLINK_LOST"
  | "BACKLINK_GAIN"
  | "TECHNICAL_ISSUE"
  | "CONTENT_OUTDATED"
  | "CWV_DEGRADED";

export type RequirementStatus =
  | "IDEA"
  | "EVALUATING"
  | "APPROVED"
  | "IN_RESEARCH"
  | "COMPLETED"
  | "ARCHIVED";

export type ContentTaskStatus =
  | "TODO"
  | "IN_PROGRESS"
  | "REVIEW"
  | "PUBLISHED"
  | "ARCHIVED";

export type WorkflowTaskStatus =
  | "TODO"
  | "IN_PROGRESS"
  | "REVIEW"
  | "DONE";

export type KeywordStatus =
  | "UNUSED"
  | "PLANNED"
  | "PUBLISHED"
  | "MONITORING";

export type SearchIntent =
  | "INFORMATIONAL"
  | "COMMERCIAL"
  | "TRANSACTIONAL"
  | "NAVIGATIONAL";

export type CompetitionLevel = "LOW" | "MEDIUM" | "HIGH";

export type IdeaSource = "MANUAL" | "COMPETITOR" | "MONITOR" | "EXTERNAL";

export type SiteStatus = "ACTIVE" | "PAUSED" | "SOLD";

export type MonetizationMode = "ADS" | "AFFILIATE" | "SAAS" | "LEAD_GEN";

export const STATUS_COLORS: Record<string, string> = {
  IDEA: "bg-gray-100 text-gray-700",
  EVALUATING: "bg-yellow-100 text-yellow-700",
  APPROVED: "bg-blue-100 text-blue-700",
  IN_RESEARCH: "bg-purple-100 text-purple-700",
  IN_PROGRESS: "bg-purple-100 text-purple-700",
  COMPLETED: "bg-green-100 text-green-700",
  PUBLISHED: "bg-green-100 text-green-700",
  DONE: "bg-green-100 text-green-700",
  ARCHIVED: "bg-gray-100 text-gray-500",
  TODO: "bg-gray-100 text-gray-700",
  REVIEW: "bg-yellow-100 text-yellow-700",
  NEW: "bg-red-100 text-red-700",
  ACKNOWLEDGED: "bg-yellow-100 text-yellow-700",
  RESOLVED: "bg-green-100 text-green-700",
  IGNORED: "bg-gray-100 text-gray-500",
  UNUSED: "bg-gray-100 text-gray-500",
  PLANNED: "bg-blue-100 text-blue-700",
  MONITORING: "bg-purple-100 text-purple-700",
  ACTIVE: "bg-green-100 text-green-700",
  PAUSED: "bg-yellow-100 text-yellow-700",
  SOLD: "bg-gray-100 text-gray-500",
};

export const SEVERITY_COLORS: Record<AlertSeverity, string> = {
  P1: "bg-red-100 text-red-700 border-red-200",
  P2: "bg-orange-100 text-orange-700 border-orange-200",
  P3: "bg-yellow-100 text-yellow-700 border-yellow-200",
  P4: "bg-blue-100 text-blue-700 border-blue-200",
};

export const INTENT_LABELS: Record<SearchIntent, string> = {
  INFORMATIONAL: "信息型",
  COMMERCIAL: "商业型",
  TRANSACTIONAL: "交易型",
  NAVIGATIONAL: "导航型",
};

export const COMPETITION_LABELS: Record<CompetitionLevel, string> = {
  LOW: "低竞争",
  MEDIUM: "中竞争",
  HIGH: "高竞争",
};