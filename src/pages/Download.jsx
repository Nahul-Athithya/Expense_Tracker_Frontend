import { exportAPI } from '../services/api';
import Sidebar from '../components/Sidebar';

const Download = () => {
  const handleDownload = async (type) => {
    try {
      let response;
      let filename;

      switch (type) {
        case 'income':
          response = await exportAPI.exportIncome();
          filename = 'income_report.xlsx';
          break;
        case 'expense':
          response = await exportAPI.exportExpense();
          filename = 'expense_report.xlsx';
          break;
        case 'summary':
          response = await exportAPI.exportSummary();
          filename = 'financial_summary.xlsx';
          break;
        default:
          return;
      }

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      alert('Failed to download file');
      console.error('Download error:', error);
    }
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="ml-64 flex-1 p-8">
        <h1 className="text-3xl font-bold mb-8">Download Reports</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <div className="text-6xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-2">Income Report</h3>
            <p className="text-gray-600 mb-4">Download all income transactions</p>
            <button
              onClick={() => handleDownload('income')}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              Download Excel
            </button>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <div className="text-6xl mb-4">💰</div>
            <h3 className="text-xl font-bold mb-2">Expense Report</h3>
            <p className="text-gray-600 mb-4">Download all expense transactions</p>
            <button
              onClick={() => handleDownload('expense')}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              Download Excel
            </button>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <div className="text-6xl mb-4">📈</div>
            <h3 className="text-xl font-bold mb-2">Financial Summary</h3>
            <p className="text-gray-600 mb-4">Download financial summary</p>
            <button
              onClick={() => handleDownload('summary')}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              Download Excel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Download;
