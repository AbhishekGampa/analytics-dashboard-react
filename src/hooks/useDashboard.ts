import { useState, useCallback } from "react";
import type {
  DashboardData,
  Widget,
  AddWidgetFormData,
} from "../types/dashboard";
import { initialDashboardData } from "../data/dashboardData";

export const useDashboard = () => {
  const [dashboardData, setDashboardData] =
    useState<DashboardData>(initialDashboardData);
  const [searchTerm, setSearchTerm] = useState("");

  const addWidget = useCallback(
    (categoryId: string, widgetData: AddWidgetFormData) => {
      const newWidget: Widget = {
        id: `widget-${Date.now()}`,
        name: widgetData.name,
        text: widgetData.text,
        categoryId,
      };

      setDashboardData((prev) => ({
        categories: prev.categories.map((category) =>
          category.id === categoryId
            ? { ...category, widgets: [...category.widgets, newWidget] }
            : category
        ),
      }));
    },
    []
  );

  const removeWidget = useCallback((widgetId: string) => {
    setDashboardData((prev) => ({
      categories: prev.categories.map((category) => ({
        ...category,
        widgets: category.widgets.filter((widget) => widget.id !== widgetId),
      })),
    }));
  }, []);

  const getAllWidgets = useCallback(() => {
    return dashboardData.categories.flatMap((category) => category.widgets);
  }, [dashboardData]);

  const getFilteredWidgets = useCallback(() => {
    const allWidgets = getAllWidgets();
    if (!searchTerm) return allWidgets;

    return allWidgets.filter(
      (widget) =>
        widget.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        widget.text.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [getAllWidgets, searchTerm]);

  const getCategoryById = useCallback(
    (categoryId: string) => {
      return dashboardData.categories.find(
        (category) => category.id === categoryId
      );
    },
    [dashboardData]
  );

  return {
    dashboardData,
    searchTerm,
    setSearchTerm,
    addWidget,
    removeWidget,
    getAllWidgets,
    getFilteredWidgets,
    getCategoryById,
  };
};
