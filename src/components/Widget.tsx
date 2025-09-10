import React from "react";
import type { Widget as WidgetType } from "../types/dashboard";

interface WidgetProps {
  widget: WidgetType;
  onRemove: (widgetId: string) => void;
}

const Widget: React.FC<WidgetProps> = ({ widget, onRemove }) => {
  const renderChart = () => {
    if (widget.name === "Cloud Accounts") {
      return (
        <div className="flex items-center justify-center h-32 relative">
          {/* Donut chart simulation */}
          <div className="relative w-24 h-24">
            <svg
              className="w-24 h-24 transform -rotate-90"
              viewBox="0 0 100 100"
            >
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="#e5e7eb"
                strokeWidth="12"
                fill="transparent"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="#3b82f6"
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={`${2 * Math.PI * 40 * 0.5} ${
                  2 * Math.PI * 40
                }`}
                strokeDashoffset="0"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800">2</div>
                <div className="text-xs text-gray-500">Total</div>
              </div>
            </div>
          </div>
          <div className="ml-4 space-y-1">
            <div className="flex items-center text-xs">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
              <span>Connected (2)</span>
            </div>
            <div className="flex items-center text-xs">
              <div className="w-3 h-3 bg-gray-300 rounded-full mr-2"></div>
              <span>Not Connected (2)</span>
            </div>
          </div>
        </div>
      );
    }

    if (widget.name === "Cloud Account Risk Assessment") {
      return (
        <div className="flex items-center justify-center h-32 relative">
          {/* Multi-colored donut chart */}
          <div className="relative w-24 h-24">
            <svg
              className="w-24 h-24 transform -rotate-90"
              viewBox="0 0 100 100"
            >
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="#dc2626"
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={`${2 * Math.PI * 40 * 0.68} ${
                  2 * Math.PI * 40
                }`}
                strokeDashoffset="0"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="#f59e0b"
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={`${2 * Math.PI * 40 * 0.27} ${
                  2 * Math.PI * 40
                }`}
                strokeDashoffset={`-${2 * Math.PI * 40 * 0.68}`}
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="#10b981"
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={`${2 * Math.PI * 40 * 0.04} ${
                  2 * Math.PI * 40
                }`}
                strokeDashoffset={`-${2 * Math.PI * 40 * 0.95}`}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-xl font-bold text-gray-800">9659</div>
                <div className="text-xs text-gray-500">Total</div>
              </div>
            </div>
          </div>
          <div className="ml-4 space-y-1 text-xs">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-600 rounded-full mr-2"></div>
              <span>Failed (68%)</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
              <span>Warning (27%)</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-gray-400 rounded-full mr-2"></div>
              <span>Not Available (1%)</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span>Passed (4%)</span>
            </div>
          </div>
        </div>
      );
    }

    if (widget.name === "Image Risk Assessment") {
      return (
        <div className="h-32 flex flex-col justify-center">
          <div className="text-2xl font-bold text-gray-800 mb-1">1470</div>
          <div className="text-sm text-gray-600 mb-4">
            Total Vulnerabilities
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="flex h-full">
              <div className="bg-red-600 w-1/12"></div>
              <div className="bg-yellow-500 flex-1"></div>
            </div>
          </div>
          <div className="flex justify-between text-xs text-gray-600 mt-2">
            <span>■ Critical (9)</span>
            <span>■ High (150)</span>
          </div>
        </div>
      );
    }

    if (widget.name === "Image Security Issues") {
      return (
        <div className="h-32 flex flex-col justify-center">
          <div className="text-2xl font-bold text-gray-800 mb-1">2</div>
          <div className="text-sm text-gray-600 mb-4">Total Images</div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="flex h-full">
              <div className="bg-red-600 w-1/2"></div>
              <div className="bg-yellow-500 w-1/2"></div>
            </div>
          </div>
          <div className="flex justify-between text-xs text-gray-600 mt-2">
            <span>■ Critical (2)</span>
            <span>■ High (2)</span>
          </div>
        </div>
      );
    }

    // Default for "No Graph data available" widgets
    return (
      <div className="h-32 flex flex-col items-center justify-center text-gray-400">
        <svg
          className="w-16 h-16 mb-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
        <span className="text-sm">No Graph data available!</span>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg p-4 border border-gray-200 relative h-48">
      {/* Remove button */}
      <button
        onClick={() => onRemove(widget.id)}
        className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition-colors z-10"
        aria-label="Remove widget"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      {/* Widget content */}
      <div className="pr-6">
        <h3 className="font-medium text-gray-800 mb-4 text-sm">
          {widget.name}
        </h3>
        {renderChart()}
      </div>
    </div>
  );
};

export default Widget;
