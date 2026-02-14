import { useState, useEffect } from 'react';
import { incomeAPI } from '../services/api';
import Sidebar from '../components/Sidebar';

const Income = () => {
  const [incomes, setIncomes] = useState([]);
  const [form, setForm] = useState({ amount: '', source: '', description: '', date: new Date().toISOString().split('T')[0] });
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetchIncomes();
  }, []);

  const fetchIncomes = async () => {
    try {
      const [incomesRes, totalRes] = await Promise.all([incomeAPI.getAll(), incomeAPI.getTotal()]);
      setIncomes(incomesRes.data);
      setTotal(totalRes.data);
    } catch (error) {
      console.error('Failed to fetch incomes:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await incomeAPI.create(form);
      setForm({ amount: '', source: '', description: '', date: new Date().toISOString().split('T')[0] });
      fetchIncomes();
    } catch (error) {
      alert('Failed to add income');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await incomeAPI.delete(id);
        fetchIncomes();
      } catch (error) {
        alert('Failed to delete income');
      }
    }
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="ml-64 flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Income Management</h1>
          <div className="bg-green-100 px-6 py-3 rounded-lg">
            <span className="text-green-800 font-semibold text-xl">
              Total: ₹{total.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold mb-4">Add New Income</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Amount *</label>
                <input
                  type="number"
                  required
                  className="w-full px-3 py-2 border rounded-lg"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Source *</label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border rounded-lg"
                  value={form.source}
                  onChange={(e) => setForm({ ...form, source: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  className="w-full px-3 py-2 border rounded-lg"
                  rows="3"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Date *</label>
                <input
                  type="date"
                  required
                  className="w-full px-3 py-2 border rounded-lg"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                />
              </div>
              <button type="submit" className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
                Add Income
              </button>
            </form>
          </div>

          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold mb-4">Income History</h3>
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {incomes.map((income) => (
                <div key={income.id} className="border-l-4 border-green-500 bg-gray-50 p-4 rounded">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="font-semibold text-lg">{income.source}</div>
                      {income.description && <div className="text-gray-600 text-sm mt-1">{income.description}</div>}
                      <div className="text-gray-500 text-sm mt-2">{new Date(income.date).toLocaleDateString('en-IN')}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-green-600 font-bold text-xl">₹{income.amount.toLocaleString('en-IN')}</div>
                      <button
                        onClick={() => handleDelete(income.id)}
                        className="mt-2 text-red-600 hover:text-red-800 text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Income;
