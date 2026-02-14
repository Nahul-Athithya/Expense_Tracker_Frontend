import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { dashboardAPI, expenseAPI } from '../services/api';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [categoryData, setCategoryData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [summaryRes, categoryRes] = await Promise.all([
        dashboardAPI.getSummary(),
        expenseAPI.getCategoryWise()
      ]);
      
      setSummary(summaryRes.data);
      
      const chartData = Object.entries(categoryRes.data).map(([name, value]) => ({
        name,
        value
      }));
      setCategoryData(chartData);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D', '#FFC658', '#FF6B9D', '#C23F'];

  if (!summary) return <div className="flex justify-center items-center h-screen">Loading...</div>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      
      {/* Balance Card */}
      <div className="bg-white rounded-lg shadow-lg p-8 mb-8 text-center max-w-2xl mx-auto">
        <div className="text-gray-600 mb-2">Your Balance</div>
        <div className="text-5xl font-bold mb-2">{formatCurrency(summary.currentBalance)}</div>
        <div className="text-gray-500">{new Date().toLocaleDateString('en-IN')}</div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 justify-center mb-8">
        <button
          onClick={() => navigate('/income')}
          className="bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800 italic font-medium"
        >
          Add Income
        </button>
        <button
          onClick={() => navigate('/expense')}
          className="bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800 italic font-medium"
        >
          Add Expense
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-green-50 p-6 rounded-lg">
          <h3 className="text-green-800 text-lg mb-2">Total Income</h3>
          <p className="text-3xl font-bold text-green-600">{formatCurrency(summary.totalIncome)}</p>
        </div>
        <div className="bg-red-50 p-6 rounded-lg">
          <h3 className="text-red-800 text-lg mb-2">Total Expenses</h3>
          <p className="text-3xl font-bold text-red-600">{formatCurrency(summary.totalExpense)}</p>
        </div>
        <div className="bg-blue-50 p-6 rounded-lg">
          <h3 className="text-blue-800 text-lg mb-2">Net Balance</h3>
          <p className="text-3xl font-bold text-blue-600">{formatCurrency(summary.currentBalance)}</p>
        </div>
      </div>

      {/* Category-wise Expenses Chart */}
      {categoryData.length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Expenses by Category</h2>
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
