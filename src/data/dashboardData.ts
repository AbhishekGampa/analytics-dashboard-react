import type { DashboardData } from "../types/dashboard";

export const initialDashboardData: DashboardData = {
  categories: [
    {
      id: "cspm-executive",
      name: "CSPM Executive Dashboard",
      widgets: [
        {
          id: "widget-1",
          name: "Cloud Accounts",
          text: "2 Total",
          categoryId: "cspm-executive",
        },
        {
          id: "widget-2",
          name: "Cloud Account Risk Assessment",
          text: "9659 Total",
          categoryId: "cspm-executive",
        },
      ],
    },
    {
      id: "cwpp-dashboard",
      name: "CWPP Dashboard",
      widgets: [
        {
          id: "widget-3",
          name: "Top 5 Namespace Specific Alerts",
          text: "No Graph data available!",
          categoryId: "cwpp-dashboard",
        },
        {
          id: "widget-4",
          name: "Workload Alerts",
          text: "No Graph data available!",
          categoryId: "cwpp-dashboard",
        },
      ],
    },
    {
      id: "registry-scan",
      name: "Registry Scan",
      widgets: [
        {
          id: "widget-5",
          name: "Image Risk Assessment",
          text: "1470 Total Vulnerabilities",
          categoryId: "registry-scan",
        },
        {
          id: "widget-6",
          name: "Image Security Issues",
          text: "2 Total Images",
          categoryId: "registry-scan",
        },
      ],
    },
  ],
};
