import React, { useState } from "react";

interface WidgetOption {
  id: string;
  name: string;
  checked: boolean;
}

interface AddWidgetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (selectedWidgets: string[]) => void;
  categoryName: string;
}

const AddWidgetModal: React.FC<AddWidgetModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  categoryName,
}) => {
  console.log("categoryName: ", categoryName);
  const [activeTab, setActiveTab] = useState("CSPM");
  const [widgets, setWidgets] = useState<{ [key: string]: WidgetOption[] }>({
    CSPM: [
      { id: "cloud-accounts", name: "Cloud Accounts", checked: true },
      {
        id: "cloud-account-risk",
        name: "Cloud Account Risk Assessment",
        checked: true,
      },
    ],
    CWPP: [
      {
        id: "top-5-namespaces",
        name: "Top 5 Namespace Specific Alerts",
        checked: false,
      },
      { id: "workload-alerts", name: "Workload Alerts", checked: false },
    ],
    Image: [
      { id: "image-risk", name: "Image Risk Assessment", checked: false },
      { id: "image-security", name: "Image Security Issues", checked: false },
    ],
    Ticket: [
      { id: "ticket-1", name: "Ticket Widget 1", checked: false },
      { id: "ticket-2", name: "Ticket Widget 2", checked: false },
    ],
  });

  const tabs = ["CSPM", "CWPP", "Image", "Ticket"];

  const handleCheckboxChange = (tabName: string, widgetId: string) => {
    setWidgets((prev) => ({
      ...prev,
      [tabName]: prev[tabName].map((widget) =>
        widget.id === widgetId
          ? { ...widget, checked: !widget.checked }
          : widget
      ),
    }));
  };

  const handleConfirm = () => {
    const selectedWidgets: string[] = [];
    Object.values(widgets).forEach((tabWidgets) => {
      tabWidgets.forEach((widget) => {
        if (widget.checked) {
          selectedWidgets.push(widget.name);
        }
      });
    });
    onConfirm(selectedWidgets);
    onClose();
  };

  const handleCancel = () => {
    // Reset all checkboxes
    setWidgets((prev) => {
      const resetWidgets: { [key: string]: WidgetOption[] } = {};
      Object.keys(prev).forEach((tabName) => {
        resetWidgets[tabName] = prev[tabName].map((widget) => ({
          ...widget,
          checked: false,
        }));
      });
      return resetWidgets;
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Background overlay */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={handleCancel}
      />

      {/* Right-side modal panel */}
      <div className="absolute right-0 top-0 h-full w-full max-w-xl bg-white shadow-2xl flex flex-col">
        {/* Header */}
        <div className="bg-indigo-700 text-white px-6 py-4 flex justify-between items-center">
          <h2 className="text-lg font-medium">Add Widget</h2>
          <button
            onClick={handleCancel}
            className="text-white hover:text-gray-200 transition-colors"
          >
            <svg
              className="w-5 h-5"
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
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-6">
            <p className="text-gray-600 text-sm mb-6">
              Personalise your dashboard by adding the following widget
            </p>

            {/* Tabs */}
            <div className="flex border-b border-gray-200 mb-8">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 font-medium text-sm transition-colors ${
                    activeTab === tab
                      ? "text-indigo-600 border-b-2 border-indigo-600 bg-gray-50"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Widget Checkboxes */}
            <div className="space-y-1">
              {widgets[activeTab]?.map((widget) => (
                <label
                  key={widget.id}
                  className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-md cursor-pointer border border-transparent hover:border-gray-200 transition-all"
                >
                  <input
                    type="checkbox"
                    checked={widget.checked}
                    onChange={() => handleCheckboxChange(activeTab, widget.id)}
                    className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                  />
                  <span className="text-gray-700 text-sm">{widget.name}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-6">
          <div className="flex justify-end space-x-3">
            <button
              onClick={handleCancel}
              className="px-6 py-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              className="px-6 py-2 bg-indigo-700 text-white rounded-md hover:bg-indigo-800 transition-colors"
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddWidgetModal;
