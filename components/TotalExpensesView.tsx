
import React from 'react';
import { 
  ArrowLeft, Download, ChevronDown, ChevronLeft, ChevronRight 
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { MOCK_EXPENSE_HISTORY_DATA, MOCK_EXPENSE_TRANSACTIONS } from '../constants';

interface TotalExpensesViewProps {
  onBack: () => void;
}

const TotalExpensesView: React.FC<TotalExpensesViewProps> = ({ onBack }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Breadcrumb */}
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-gray-400 hover:text-gray-900 transition-colors text-sm font-bold"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </button>

      {/* Header Area */}
      <div>
        <h1 className="text-3xl font-black text-gray-900">Total Expenses</h1>
        <p className="text-gray-500 text-sm mt-1 font-semibold">Detailed breakdown and history</p>
      </div>

      {/* KPI Card */}
      <div className="w-full sm:w-64">
        <div className="bg-white p-5 rounded-2xl border-l-4 border-l-red-500 border border-gray-100 shadow-sm">
          <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Total Expenses</p>
          <h3 className="text-2xl font-black text-gray-900 mt-1">Rs. 50,000</h3>
          <p className="text-[10px] text-red-500 font-bold mt-1">+22.4% Last Month</p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
        <div className="flex items-center justify-between mb-10">
          <h3 className="font-black text-gray-900">Total Expenses (2025)</h3>
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-4 py-1.5 text-xs font-bold text-gray-500 cursor-pointer hover:bg-white transition-all">
            January
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
        
        <div className="h-[360px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={MOCK_EXPENSE_HISTORY_DATA}>
              <defs>
                <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: '#9ca3af', fontWeight: 'bold' }} 
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: '#9ca3af', fontWeight: 'bold' }} 
                tickFormatter={(value) => value === 0 ? '0' : `Rs. ${value/1000}k`}
              />
              <Tooltip 
                cursor={{ stroke: '#ef4444', strokeWidth: 1 }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-white p-3 rounded-xl shadow-2xl border border-gray-100 text-center animate-in zoom-in-95 duration-200">
                        <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Jan 21</p>
                        <p className="text-sm font-black text-red-600">Rs. 50,000</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#ef4444" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorExpense)" 
                activeDot={{ r: 6, fill: '#fff', stroke: '#ef4444', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Transactions Section */}
      <div className="space-y-6">
        <h2 className="text-xl font-black text-gray-900">Recent Transactions</h2>
        
        <div className="bg-white border border-gray-100 rounded-3xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-indigo-50/30 text-gray-400 uppercase text-[10px] font-black tracking-widest border-b border-gray-100">
                <tr>
                  <th className="px-8 py-5">Date</th>
                  <th className="px-8 py-5">Description</th>
                  <th className="px-8 py-5">Transaction ID</th>
                  <th className="px-8 py-5 text-right">Amount</th>
                  <th className="px-8 py-5 text-right">Expense</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {MOCK_EXPENSE_TRANSACTIONS.map((tx, i) => (
                  <tr key={i} className="hover:bg-red-50/10 transition-colors">
                    <td className="px-8 py-5 text-sm font-bold text-gray-500">{tx.date}</td>
                    <td className="px-8 py-5 text-sm font-bold text-gray-800">{tx.description}</td>
                    <td className="px-8 py-5 text-sm font-black text-gray-900">{tx.id}</td>
                    <td className="px-8 py-5 text-sm font-bold text-gray-800 text-right">{tx.amount}</td>
                    <td className="px-8 py-5 text-sm font-black text-red-600 text-right">{tx.expense}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-8 border-t border-gray-100 flex items-center justify-between">
            <button className="flex items-center gap-1 text-xs font-black text-gray-400 hover:text-gray-900 border border-gray-200 px-4 py-2 rounded-xl transition-all hover:bg-gray-50">
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5, '...', 24].map((n, i) => (
                <button 
                  key={i} 
                  className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-black transition-all ${n === 1 ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-gray-400 hover:bg-gray-50'}`}
                >
                  {n}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-1 text-xs font-black text-gray-400 hover:text-gray-900 border border-gray-200 px-4 py-2 rounded-xl transition-all hover:bg-gray-50">
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 bg-indigo-50/80 flex justify-center border-t border-indigo-100">
            <button className="text-indigo-600 font-black text-[10px] uppercase tracking-[0.25em] hover:underline">View All Expenses</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TotalExpensesView;
