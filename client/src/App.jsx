import React, { useState, useEffect } from 'react';
import { Plus, Trash2, PieChart, Wallet, Calendar, ArrowUpRight, ArrowDownRight, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import { getExpenses, createExpense, deleteExpense } from './services/api';

const App = () => {
  const [expenses, setExpenses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: 'Food',
    date: format(new Date(), 'yyyy-MM-dd'),
    description: '',
  });

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const response = await getExpenses();
      setExpenses(response.data);
    } catch (error) {
      toast.error('Failed to fetch expenses');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createExpense(formData);
      toast.success('Expense added successfully');
      setFormData({ title: '', amount: '', category: 'Food', date: format(new Date(), 'yyyy-MM-dd'), description: '' });
      setShowForm(false);
      fetchExpenses();
    } catch (error) {
      toast.error('Failed to add expense');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteExpense(id);
      toast.success('Expense deleted');
      fetchExpenses();
    } catch (error) {
      toast.error('Failed to delete expense');
    }
  };

  const totalAmount = expenses.reduce((sum, exp) => sum + parseFloat(exp.amount), 0);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 glass border-r border-slate-200 hidden md:flex flex-col p-6 z-20">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center text-white shadow-lg">
            <Wallet size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">ExpensePro</h1>
        </div>
        
        <nav className="space-y-2">
          <a href="#" className="flex items-center gap-3 p-3 bg-blue-50 text-blue-600 rounded-xl font-medium transition-all">
            <LayoutDashboard size={20} /> Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 p-3 text-slate-500 hover:bg-slate-100 rounded-xl transition-all">
            <PieChart size={20} /> Analytics
          </a>
          <a href="#" className="flex items-center gap-3 p-3 text-slate-500 hover:bg-slate-100 rounded-xl transition-all">
            <Calendar size={20} /> Calendar
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Dashboard Overview</h2>
            <p className="text-slate-500 mt-1">Track and manage your spending with ease.</p>
          </div>
          <button 
            onClick={() => setShowForm(true)}
            className="premium-gradient px-6 py-3 rounded-xl text-white font-semibold shadow-lg hover:shadow-blue-200 hover:scale-105 transition-all flex items-center gap-2"
          >
            <Plus size={20} /> Add Expense
          </button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="glass p-6 rounded-3xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between mb-4">
              <span className="text-slate-500 font-medium">Total Balance</span>
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <Wallet size={20} />
              </div>
            </div>
            <div className="text-3xl font-bold">${totalAmount.toLocaleString()}</div>
            <div className="mt-2 flex items-center gap-1 text-emerald-500 text-sm font-medium">
              <ArrowUpRight size={16} /> +12.5% from last month
            </div>
          </div>
          {/* Add more stats if needed */}
        </div>

        {/* List and Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <div className="glass rounded-3xl overflow-hidden p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Recent Expenses</h3>
                <button className="text-blue-600 text-sm font-semibold hover:underline">View All</button>
              </div>
              
              <div className="space-y-4">
                <AnimatePresence>
                  {expenses.length === 0 ? (
                    <div className="text-center py-10 text-slate-400">No expenses found. Start by adding one!</div>
                  ) : (
                    expenses.map((expense) => (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        key={expense.id} 
                        className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl hover:shadow-md transition-shadow group"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold ${
                            expense.category === 'Food' ? 'bg-orange-400' :
                            expense.category === 'Transport' ? 'bg-indigo-400' :
                            expense.category === 'Health' ? 'bg-emerald-400' :
                            expense.category === 'Entertainment' ? 'bg-pink-400' :
                            'bg-slate-400'
                          }`}>
                            {expense.category[0]}
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{expense.title}</div>
                            <div className="text-sm text-slate-500">{expense.category} • {format(new Date(expense.date), 'MMM dd, yyyy')}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-lg font-bold">-${parseFloat(expense.amount).toFixed(2)}</div>
                          <button 
                            onClick={() => handleDelete(expense.id)}
                            className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          <aside>
             {/* Form Modal/Overlay Simulation (showing as a sidebar for simplicity in this view) */}
             <AnimatePresence>
              {showForm && (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="glass p-8 rounded-3xl sticky top-10 border-blue-100 shadow-blue-100"
                >
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold">Add Expense</h3>
                    <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-600">✕</button>
                  </div>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2">Title</label>
                      <input 
                        type="text" 
                        required
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                        placeholder="e.g. Grocery Shop"
                        value={formData.title}
                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-600 mb-2">Amount</label>
                        <input 
                          type="number" 
                          step="0.01"
                          required
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                          placeholder="0.00"
                          value={formData.amount}
                          onChange={(e) => setFormData({...formData, amount: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-600 mb-2">Category</label>
                        <select 
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all appearance-none"
                          value={formData.category}
                          onChange={(e) => setFormData({...formData, category: e.target.value})}
                        >
                          <option>Food</option>
                          <option>Transport</option>
                          <option>Entertainment</option>
                          <option>Health</option>
                          <option>Utilities</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2">Date</label>
                      <input 
                        type="date" 
                        required
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                        value={formData.date}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                      />
                    </div>

                    <button 
                      type="submit"
                      className="w-full premium-gradient py-4 rounded-xl text-white font-bold shadow-lg hover:shadow-blue-200 hover:scale-[1.02] active:scale-95 transition-all"
                    >
                      Save Expense
                    </button>
                  </form>
                </motion.div>
              )}
             </AnimatePresence>

             {!showForm && (
               <div className="p-8 bg-blue-600 rounded-3xl text-white shadow-xl relative overflow-hidden">
                 <div className="relative z-10">
                   <h4 className="text-xl font-bold mb-2">Smart Insights</h4>
                   <p className="text-blue-100 text-sm mb-6">You've spent 15% less on Food this week compared to average. High five!</p>
                   <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-semibold transition-all">Details</button>
                 </div>
                 <div className="absolute -right-6 -bottom-6 text-white/10 rotate-12">
                   <PieChart size={120} />
                 </div>
               </div>
             )}
          </aside>
        </div>
      </main>
    </div>
  );
};

export default App;
