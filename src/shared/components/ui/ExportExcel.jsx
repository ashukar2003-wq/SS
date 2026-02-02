import * as XLSX from 'xlsx';

function ExportExcel({ data = [], columns = [], filename = 'export' }) {
  const handleExcel = () => {
    const worksheetData = [
      columns.map(col => col.label),
      ...data.map(row => columns.map(col => row[col.key])),
    ];
    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
    XLSX.writeFile(workbook, `${filename}.xlsx`);
  };

  return (
    <button
      onClick={handleExcel}
      className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm"
    >
      Excel
    </button>
  );
}

export default ExportExcel;
