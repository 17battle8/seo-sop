import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Site {
  id: string;
  name: string;
  domain: string;
  status: "ACTIVE" | "PAUSED" | "SOLD";
}

interface Requirement {
  id: string;
  title: string;
  status: "IDEA" | "EVALUATING" | "APPROVED" | "IN_RESEARCH" | "COMPLETED" | "ARCHIVED";
  priorityScore?: number;
}

interface Alert {
  id: string;
  type: string;
  severity: "P1" | "P2" | "P3" | "P4";
  status: "NEW" | "ACKNOWLEDGED" | "RESOLVED" | "IGNORED";
  title: string;
}

interface AppState {
  currentSite: Site | null;
  setCurrentSite: (site: Site | null) => void;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  requirements: Requirement[];
  setRequirements: (requirements: Requirement[]) => void;
  alerts: Alert[];
  setAlerts: (alerts: Alert[]) => void;
  unreadAlertCount: number;
  incrementUnreadAlerts: () => void;
  clearUnreadAlerts: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      currentSite: null,
      setCurrentSite: (site) => set({ currentSite: site }),
      sidebarCollapsed: false,
      toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      requirements: [],
      setRequirements: (requirements) => set({ requirements }),
      alerts: [],
      setAlerts: (alerts) => set({ alerts }),
      unreadAlertCount: 0,
      incrementUnreadAlerts: () => set((state) => ({ unreadAlertCount: state.unreadAlertCount + 1 })),
      clearUnreadAlerts: () => set({ unreadAlertCount: 0 }),
    }),
    {
      name: "seo-sop-storage",
      partialize: (state) => ({
        currentSite: state.currentSite,
        sidebarCollapsed: state.sidebarCollapsed,
      }),
    }
  )
);