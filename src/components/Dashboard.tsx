import React, { useState } from "react";
import { useDashboard } from "../hooks/useDashboard";
import Widget from "./Widget";
import AddWidgetModal from "./AddWidgetModal";
import SearchBar from "./SearchBar";

const Dashboard: React.FC = () => {
  const {
    dashboardData,
    searchTerm,
    setSearchTerm,
    addWidget,
    removeWidget,
    getFilteredWidgets,
  } = useDashboard();

  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddWidget = (categoryId: string) => {
    setSelectedCategoryId(categoryId);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedCategoryId(null);
  };

  const handleWidgetConfirm = (selectedWidgets: string[]) => {
    if (selectedCategoryId) {
      selectedWidgets.forEach((widgetName) => {
        addWidget(selectedCategoryId, {
          name: widgetName,
          text: `Sample data for ${widgetName}`,
        });
      });
    }
  };

  const selectedCategory = dashboardData.categories.find(
    (cat) => cat.id === selectedCategoryId
  );
  const filteredWidgets = getFilteredWidgets();

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            CNAPP Dashboard
          </h1>
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            placeholder="Search anything..."
          />
        </div>

        {/* Search Results */}
        {searchTerm && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Search Results ({filteredWidgets.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredWidgets.map((widget) => (
                <Widget
                  key={widget.id}
                  widget={widget}
                  onRemove={removeWidget}
                />
              ))}
            </div>
            {filteredWidgets.length === 0 && (
              <p className="text-gray-500 text-center py-8">
                No widgets found matching your search.
              </p>
            )}
          </div>
        )}

        {/* Categories */}
        {!searchTerm && (
          <div className="space-y-6">
            {dashboardData.categories.map((category) => (
              <div key={category.id} className="space-y-4">
                {/* Category Header */}
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-semibold text-gray-900">
                    {category.name}
                  </h2>
                  <button
                    onClick={() => handleAddWidget(category.id)}
                    className="flex items-center space-x-1 px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 transition-colors"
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
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                    <span>Add Widget</span>
                  </button>
                </div>

                {/* Widgets Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.widgets.map((widget) => (
                    <Widget
                      key={widget.id}
                      widget={widget}
                      onRemove={removeWidget}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add Widget Modal */}
        <AddWidgetModal
          isOpen={isModalOpen}
          onClose={handleModalClose}
          onConfirm={handleWidgetConfirm}
          categoryName={selectedCategory?.name || ""}
        />
      </div>
    </div>
  );
};

export default Dashboard;
