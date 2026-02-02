import { useEffect } from "react";
import { FiArrowDown, FiArrowUp, FiSearch, FiSettings } from "react-icons/fi";
import useTable from "../../../../../hooks/useTable";

export default function TablesOne({
  data: externalData,
  columns: externalColumns,
  title,
  initialSort,
  initialItemsPerPage,
  currentPage,
  onPageChange,
  totalItems,
  itemsPerPage,
  onItemsPerPageChange,
  itemsPerPageOptions,
}) {
  // Use the table hook
  const {
    currentItems,
    sortConfig,
    requestSort,
    searchQuery,
    setSearchQuery,
    setCurrentPage,
    handleItemsPerPageChange,
    showItemsPerPageDropdown,
    toggleItemsPerPageDropdown,
    closeItemsPerPageDropdown,
  } = useTable({
    data: externalData,
    columns: externalColumns,
    initialSort,
    initialItemsPerPage,
    itemsPerPageOptions,
  });

  // Get sort indicator
  const getSortIcon = (columnKey) => {
    if (sortConfig.key === columnKey) {
      return sortConfig.direction === "ascending" ? (
        <FiArrowUp className="inline ml-1" />
      ) : (
        <FiArrowDown className="inline ml-1" />
      );
    }
    return null;
  };

  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfFirstItem = (currentPage - 1) * itemsPerPage + 1;
  const indexOfLastItem = Math.min(currentPage * itemsPerPage, totalItems);

  // Close dropdown when clicking outside
  useEffect(() => {
    document.addEventListener("click", closeItemsPerPageDropdown);
    return () => {
      document.removeEventListener("click", closeItemsPerPageDropdown);
    };
  }, [closeItemsPerPageDropdown]);

  // Use external columns
  const columns = externalColumns;

  return (
    <div className="bg-gradient-to-b from-white to-gray-50 shadow-xl rounded-xl p-6 border border-gray-200 relative">
      {/* Background pattern overlay for visual interest */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, #4f46e5 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        ></div>
      </div>

      {/* Header with enhanced gradient background */}
      <div className="flex flex-col md:flex-row items-center justify-between pb-4 border-b border-gray-200 relative z-10">
        <div className="flex items-center space-x-2 mb-4 md:mb-0">
          <div className="w-1.5 h-6 bg-gradient-to-b from-blue-600 to-indigo-600 rounded-full"></div>
          <h2 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            {title}
          </h2>
        </div>
        <div className="relative w-full md:w-64 group">
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2.5 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 shadow-sm transition-all duration-200"
          />
          <FiSearch className="absolute left-3 top-3 text-gray-500 group-focus-within:text-red-500 transition-colors duration-200" />
        </div>
      </div>

      {/* Card body with enhanced table */}
      <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-inner bg-white relative z-10">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gradient-to-r from-blue-600 to-indigo-600">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={`px-6 py-4 text-left text-xs font-medium text-white uppercase tracking-wider cursor-pointer
        ${
          column.sortable
            ? "hover:from-blue-700 hover:to-indigo-700 transition-all duration-200"
            : ""
        }
        ${column.key === "actions" ? "sticky right-0 bg-indigo-600 z-20" : ""}
    `}
                  onClick={() => column.sortable && requestSort(column.key)}
                >
                  <div className="flex items-center">
                    {column.header}
                    {column.sortable && (
                      <div className="ml-1.5">
                        {sortConfig.key === column.key ? (
                          getSortIcon(column.key)
                        ) : (
                          <div className="text-white/40 opacity-60 hover:opacity-100">
                            <FiArrowUp className="w-3 h-3" />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {currentItems?.length > 0 ? (
              currentItems.map((item, index) => (
                <tr
                  key={item.id || index}
                  className={`
                    ${index % 2 === 0 ? "bg-white" : "bg-gray-50/70"} 
                    hover:bg-indigo-50/80 
                    transition-colors duration-150
                `}
                >
                  {columns.map((column) => (
                    <td
                      key={`${item.id || index}-${column.key}`}
                      className={`px-6 py-4 whitespace-nowrap text-sm text-gray-600
                            ${
                              column.key === sortConfig.key
                                ? "bg-indigo-50/50"
                                : ""
                            }
                            ${
                              column.key === "actions"
                                ? "sticky right-0 bg-white z-10"
                                : ""
                            }
                        `}
                    >
                      {column.render ? column.render(item) : item[column.key]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns?.length}
                  className="px-6 py-12 text-center"
                >
                  <div className="flex flex-col items-center justify-center text-gray-500">
                    <svg
                      className="w-20 h-20 mb-4 text-gray-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1"
                        d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      ></path>
                    </svg>
                    <p className="text-lg font-medium">No records found</p>
                    <p className="text-sm mt-1 max-w-md">
                      Try adjusting your search criteria or filters
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Table Controls and Pagination with enhanced styling */}
      <div className="mt-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 space-y-4 md:space-y-0">
          <div className="text-sm bg-white py-2.5 px-4 rounded-lg shadow-sm border border-gray-200 text-gray-700">
            Showing{" "}
            <span className="font-semibold text-blue-600">
              {indexOfFirstItem || 0}
            </span>{" "}
            to{" "}
            <span className="font-semibold text-blue-600">
              {indexOfLastItem || 0}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-blue-600">
              {totalItems || 0}
            </span>{" "}
            results
          </div>

          {/* Enhanced Pagination Controls - Removed animations */}
          <div className="flex justify-center">
            <nav
              aria-label="Page navigation"
              className="inline-flex shadow-md rounded-full overflow-hidden"
            >
              <ul className="inline-flex text-sm">
                <li>
                  <button
                    onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className={`flex items-center justify-center px-4 h-12 ${
                      currentPage === 1
                        ? "text-gray-400 bg-gray-100 cursor-not-allowed border-r border-gray-200"
                        : "text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 active:from-blue-600 active:to-indigo-600"
                    } transition-colors duration-200`}
                  >
                    <svg
                      className="w-4 h-4 mr-2"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                    Previous
                  </button>
                </li>

                {/* Generate page numbers - Removed animations */}
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <li key={page}>
                      <button
                        onClick={() => onPageChange(page)}
                        aria-current={currentPage === page ? "page" : undefined}
                        className={`flex items-center justify-center w-12 h-12 ${
                          currentPage === page
                            ? "bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white font-medium shadow-inner"
                            : "text-gray-700 bg-white hover:bg-gray-100 border-r border-gray-200"
                        } transition-colors duration-200`}
                      >
                        {page}
                      </button>
                    </li>
                  )
                )}

                <li>
                  <button
                    onClick={() =>
                      onPageChange(Math.min(totalPages, currentPage + 1))
                    }
                    disabled={currentPage === totalPages || totalPages === 0}
                    className={`flex items-center justify-center px-4 h-12 ${
                      currentPage === totalPages || totalPages === 0
                        ? "text-gray-400 bg-gray-100 cursor-not-allowed"
                        : "text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 active:from-blue-600 active:to-indigo-600"
                    } transition-colors duration-200`}
                  >
                    Next
                    <svg
                      className="w-4 h-4 ml-2"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </button>
                </li>
              </ul>
            </nav>
          </div>

          {/* Items Per Page Selector - Fix dropdown display */}
          <div className="relative">
            <div
              className="flex items-center space-x-2 bg-white border border-gray-200 rounded-lg px-4 py-2.5 cursor-pointer shadow-sm hover:border-indigo-300 transition-colors duration-200"
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                toggleItemsPerPageDropdown(e);
              }}
            >
              <span className="flex items-center">
                <FiSettings className="mr-2 text-blue-500" />
                <span className="text-sm text-gray-700">
                  {itemsPerPage} items per page
                </span>
              </span>
              <svg
                className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${
                  showItemsPerPageDropdown ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>

            {/* Dropdown Menu - Fix z-index and position */}
            {showItemsPerPageDropdown && (
              <div className="absolute z-50 mt-2 right-0 bg-white border border-gray-200 rounded-lg shadow-lg py-1 w-40">
                {itemsPerPageOptions?.map((option) => (
                  <div
                    key={option}
                    className={`px-4 py-2.5 text-sm cursor-pointer hover:bg-indigo-50 transition-colors duration-150 
          ${
            itemsPerPage === option
              ? "bg-indigo-50 text-blue-600 font-medium"
              : "text-blue-700"
          }`}
                    onClick={() => onItemsPerPageChange(option)}
                  >
                    {option} items
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
