import React from "react";

function ExportPrint({ data = [], columns = [], filename = "export" }) {
  const handlePrint = () => {
    const printable = window.open("", "_blank");
    if (!printable) return;

    const tableHTML = `
  <html>
    <head>
      <title>${filename}</title>
      <style>
        body { font-family: sans-serif; padding: 20px; font-size: 12px; }
        table { width: 100%; border-collapse: collapse; table-layout: fixed; }
        th, td { 
          border: 1px solid #ccc; 
          padding: 6px; 
          text-align: left; 
          word-wrap: break-word; 
          max-width: 150px;
        }
        th { background-color: #f9f9f9; }
        @media print {
          body { margin: 0; }
          table { page-break-inside: auto; }
          tr { page-break-inside: avoid; page-break-after: auto; }
        }
      </style>
    </head>
    <body>
      <h2>${filename}</h2>
      <table>
        <thead>
          <tr>${columns.map((col) => `<th>${col.label}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${data
            .map(
              (row) =>
                `<tr>${columns
                  .map((col) => `<td>${row[col.key] ?? ""}</td>`)
                  .join("")}</tr>`
            )
            .join("")}
        </tbody>
      </table>
    </body>
  </html>
`;

    printable.document.write(tableHTML);
    printable.document.close();
    printable.print();
  };

  return (
    <button
      onClick={handlePrint}
      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm"
    >
      Print
    </button>
  );
}

export default ExportPrint;
