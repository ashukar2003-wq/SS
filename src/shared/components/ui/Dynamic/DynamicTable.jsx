import React from "react";

export default function DynamicTable({
  columns = [],  // default to empty array
  data = [],     // default to empty array
  actions = [],
  setData = () => {}, // default no-op function
  title,
}) {
  const handleChange = (rowIndex, key, value) => {
    const updatedData = [...data];
    updatedData[rowIndex][key] = value;
    setData(updatedData);
  };

  return (
    <div className="overflow-x-auto border rounded-lg shadow-md mb-6">
      {/* Section Title */}
      {title && (
        <div className="bg-blue-500 text-white font-semibold text-center py-2">
          {title}
        </div>
      )}

      <table className="min-w-full bg-white border border-gray-300">
        <thead>
          <tr className="bg-[#002147]">
            {columns.map((col, index) => (
              <th
                key={index}
                className="px-4 py-2 border text-sm font-semibold text-white text-center"
              >
                {col.label}
              </th>
            ))}
            {actions.length > 0 && (
              <th className="px-4 py-2 border text-white text-center">Actions</th>
            )}
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={rowIndex % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                {columns.map((col, colIndex) => {
                  if (col.type === "dropdown") {
                    const options =
                      typeof col.getOptions === "function"
                        ? col.getOptions(row)
                        : col.options || [];

                    return (
                      <td key={colIndex} className="px-4 py-2 border text-center">
                        <select
                          className="border rounded px-2 py-1 w-full text-sm bg-white"
                          value={row[col.key] || ""}
                          onChange={(e) =>
                            handleChange(rowIndex, col.key, e.target.value)
                          }
                        >
                          <option value="">Select</option>
                          {options.map((opt, i) => (
                            <option key={i} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </td>
                    );
                  } else if (col.type === "date") {
                    return (
                      <td key={colIndex} className="px-4 py-2 border text-center">
                        <input
                          type="date"
                          className="border rounded px-2 py-1 w-full text-sm bg-white"
                          value={row[col.key] || ""}
                          onChange={(e) =>
                            handleChange(rowIndex, col.key, e.target.value)
                          }
                        />
                      </td>
                    );
                  } else {
                    return (
                      <td key={colIndex} className="px-4 py-2 border text-center">
                        <input
                          type="text"
                          className="border rounded px-2 py-1 w-full text-sm bg-white"
                          value={row[col.key] || ""}
                          onChange={(e) =>
                            handleChange(rowIndex, col.key, e.target.value)
                          }
                        />
                      </td>
                    );
                  }
                })}

                {actions.length > 0 && (
                  <td className="px-4 py-2 border text-center">
                    <div className="flex justify-center gap-2">
                      {actions.map((action, i) => (
                        <button
                          key={i}
                          onClick={() => action.onClick(row, rowIndex)}
                          className="bg-blue-500 hover:bg-blue-600 text-white text-xs px-3 py-1 rounded uppercase font-semibold"
                        >
                          {action.label}
                        </button>
                      ))}
                    </div>
                  </td>
                )}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columns.length + (actions.length > 0 ? 1 : 0)}
                className="px-4 py-2 border text-center text-gray-500"
              >
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
