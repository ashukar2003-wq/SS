import { useState } from "react";
import TablesOne from "./components/tableone";
import { tableColumns, tableData, tableInitialItemsPerPage, tableInitialSort, tableItemsPerPageOptions, tableTitle } from "./components/tableone/data";

// Define sample data outside the component - 200 entries


// Define event handlers
const handleView = (id) => {
    console.log(`View item with id: ${id}`);
};

const handleEdit = (id) => {
    console.log(`Edit item with id: ${id}`);
};

const handleDelete = (id) => {
    console.log(`Delete item with id: ${id}`);
};

export default function Tables() {
    const [activeTab, setActiveTab] = useState('tableOne');


    const tabs = [
        {
            id: 'tableOne', label: 'Table One '
        },
        { id: 'RadioButton&CheckBox', label: 'RadioButton&CheckBox' },
        { id: 'DatePicker', label: 'DatePicker' }
    ];
    return (
        <>
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
                <div className="container mx-auto px-4">
                    {/* Header Section */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-extrabold text-gray-800 mb-2 tracking-tight">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">
                                Beautiful Form Table Collection
                            </span>
                        </h1>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            A comprehensive collection of beautiful, interactive form inputs built with Tailwind CSS.
                            Each input is carefully crafted with modern design principles.
                        </p>
                    </div>

                    {/* Tabs Navigation */}
                    <div className="flex flex-wrap justify-center mb-8 gap-2">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => {
                                    setActiveTab(tab.id);
                                    if (tab.subTabs) {
                                        setActiveSubTab(tab.subTabs[0].id);
                                    }
                                }}
                                className={`px-5 py-2.5 rounded-lg font-medium transition-all duration-200 ${activeTab === tab.id
                                    ? 'bg-blue-600 text-white shadow-md'
                                    : 'bg-white text-gray-700 hover:bg-gray-100'
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6">
                        {activeTab === 'tableOne' && (
                            <TablesOne
                                data={tableData}
                                columns={tableColumns}
                                title={tableTitle}
                                initialSort={tableInitialSort}
                                initialItemsPerPage={tableInitialItemsPerPage}
                                itemsPerPageOptions={tableItemsPerPageOptions}
                            />
                        )}
                    </div>
                </div>

            </div>
        </>
    );
}