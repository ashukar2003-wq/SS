import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

function ExportPDF({ data = [], columns = [], filename = 'export' }) {
  const handlePDF = () => {
    const doc = new jsPDF();
    const tableColumn = columns.map(col => col.label);
    const tableRows = data.map(row => columns.map(col => row[col.key]));

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
    });

    doc.save(`${filename}.pdf`);
  };

  return (
    <button
      onClick={handlePDF}
      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm"
    >
      PDF
    </button>
  );
}

export default ExportPDF;