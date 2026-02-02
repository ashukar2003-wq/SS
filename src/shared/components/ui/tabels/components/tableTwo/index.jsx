import useTable from '../../../../../hooks/useTable';

export default function TablesTwo({ data, columns }) {
    const {
        currentItems,
        sortConfig,
        requestSort
    } = useTable({
        data,
        columns,
        initialSort: { key: 'attendance_date', direction: 'descending' },
    });

    const getSortIcon = (columnKey) => {
        if (sortConfig.key === columnKey) {
            return sortConfig.direction === 'ascending' ? '▲' : '▼';
        }
        return '';
    };

    return (
        <div className="overflow-x-auto rounded-md border border-gray-200 shadow-inner bg-white relative">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-100">
                    <tr>
                        {columns.map((column) => (
                            <th
                                key={column.key}
                                onClick={() => column.sortable && requestSort(column.key)}
                                className={`px-6 py-4 text-left text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer ${column.sortable ? 'hover:bg-gray-200' : ''
                                    }`}
                            >
                                {column.header} {getSortIcon(column.key)}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {data.length > 0 ? (
                        data.map((item, idx) => {
                            // Highlight row styles
                            let rowBg = idx % 2 === 0 ? "bg-white" : "bg-gray-50";
                            if (item.type === "no_data") rowBg = "bg-yellow-50";

                            return (
                                <tr
                                    key={`${item.attendance_date}-${idx}`}
                                    className={`${rowBg} hover:bg-indigo-50 transition`}
                                >
                                    {columns.map((column) => (
                                        <td key={column.key} className="px-6 py-3 text-sm text-gray-700">
                                            {column.render ? column.render(item) : item[column.key] || (
                                                item.type === "no_data"
                                                    ? "No attendance data"
                                                    : "-"
                                            )}
                                        </td>
                                    ))}
                                </tr>
                            );
                        })
                    ) : (
                        <tr>
                            <td colSpan={columns?.length} className="px-6 py-12 text-center" >
                                <div className="flex flex-col items-center justify-center text-gray-500">
                                    <svg className="w-20 h-20 mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                    </svg>
                                    <p className="text-lg font-medium">No records found</p>
                                    <p className="text-sm mt-1 max-w-md">Try adjusting your search criteria or filters to find what you're looking for</p>
                                </div>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}



