import { useState, useEffect } from 'react';
import { expenseAPI } from '../services/api';
import Sidebar from '../components/Sidebar';

const Expense = () => {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({ amount: '', category: '', description: '', date: new Date().toISOString().split('T')[0] });
  const [total, setTotal] = useState(0);

  const categories = ['Food & Dining', 'Transportation', 'Shopping', 'Entertainment', 'Bills & Utilities', 'Healthcare', 'Education', 'Travel', 'Other'];

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const [expensesRes, totalRes] = await Promise.all([expenseAPI.getAll(), expenseAPI.getTotal()]);
      setExpenses(expensesRes.data);
      setTotal(totalRes.data);
    } catch (error) {
      console.error('Failed to fetch expenses:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await expenseAPI.create(form);
      setForm({ amount: '', category: '', description: '', date: new Date().toISOString().split('T')[0] });
      fetchExpenses();
    } catch (error) {
      alert('Failed to add expense');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await expenseAPI.delete(id);
        fetchExpenses();
      } catch (error) {
        alert('Failed to delete expense');
      }
    }
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="ml-64 flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Expense Management</h1>
          <div className="bg-red-100 px-6 py-3 rounded-lg">
            <span className="text-red-800 font-semibold text-xl">
              Total: ₹{total.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold mb-4">Add New Expense</h3>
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
                <label className="block text-sm font-medium mb-1">Category *</label>
                <select
                  required
                  className="w-full px-3 py-2 border rounded-lg"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  <option value="">Select category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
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
              <button type="submit" className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700">
                Add Expense
              </button>
            </form>
          </div>

          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold mb-4">Expense History</h3>
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {expenses.map((expense) => (
                <div key={expense.id} className="border-l-4 border-red-500 bg-gray-50 p-4 rounded">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="font-semibold text-lg">{expense.category}</div>
                      {expense.description && <div className="text-gray-600 text-sm mt-1">{expense.description}</div>}
                      <div className="text-gray-500 text-sm mt-2">{new Date(expense.date).toLocaleDateString('en-IN')}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-red-600 font-bold text-xl">₹{expense.amount.toLocaleString('en-IN')}</div>
                      <button
                        onClick={() => handleDelete(expense.id)}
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

export default Expense;
