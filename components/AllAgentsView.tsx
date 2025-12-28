
import React, { useState } from 'react';
import { 
  ArrowLeft, Download, Search, ChevronDown, 
  ChevronLeft, ChevronRight, TrendingUp, AlertCircle 
} from 'lucide-react';
import { MOCK_AGENTS } from '../constants';

interface AllAgentsViewProps {
  onBack: () => void;
  onSelectAgent: () => void;
}

const AllAgentsView: React.FC<AllAgentsViewProps> = ({ onBack, onSelectAgent }) => {
  const [activeSort, setActiveSort] = useState('Revenue');

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Breadcrumb */}
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-gray-400 hover:text-gray-900 transition-colors text-sm font-bold"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </button>

      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">All Agents</h1>
          <p className="text-gray-500 text-sm mt-1 font-medium">Manage and monitor all partner performance</p>
        </div>
        <button className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-5 py-2.5 rounded-xl font-bold hover:bg-gray-50 transition-all shadow-sm">
          <Download className="w-4 h-4" />
          Export List
        </button>
      </div>

      {/* Metric Card */}
      <div className="w-full sm:w-64">
        <div className="bg-white p-5 rounded-2xl border-l-4 border-l-indigo-500 border border-gray-100 shadow-sm">
          <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Total Agents</p>
          <h3 className="text-3xl font-bold text-gray-900 mt-1">123</h3>
          <p className="text-[10px] text-green-500 font-bold mt-1">+22.4% Last Month</p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 w-full max-w-sm">
          <Search className="w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search Agents by name or ID" 
            className="bg-transparent border-none focus:ring-0 text-sm ml-2 w-full font-medium" 
          />
        </div>

        <div className="flex items-center gap-4">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Sort By:</span>
          <div className="flex bg-gray-50 p-1 rounded-xl border border-gray-100">
            {['Revenue', 'Profit', 'Growth', 'Vouchers'].map(sort => (
              <button 
                key={sort}
                onClick={() => setActiveSort(sort)}
                className={`px-5 py-1.5 text-xs font-bold rounded-lg transition-all ${activeSort === sort ? 'bg-indigo-50 text-indigo-600 border border-indigo-100' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {sort}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Agents Table */}
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-indigo-50/30 text-gray-400 uppercase text-[10px] font-black tracking-widest border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">No.</th>
                <th className="px-6 py-4">Agent Name</th>
                <th className="px-6 py-4">No. of Vouchers</th>
                <th className="px-6 py-4">Revenue</th>
                <th className="px-6 py-4">Profit</th>
                <th className="px-6 py-4 text-center">Growth (MOM)</th>
                <th className="px-6 py-4 text-center">Tickets</th>
                <th className="px-6 py-4 text-center">Solved</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {MOCK_AGENTS.map((agent, i) => (
                <tr 
                  key={i} 
                  className="hover:bg-indigo-50/20 transition-colors cursor-pointer group"
                  onClick={() => agent.name === 'Bright Path Education' && onSelectAgent()}
                >
                  <td className="px-6 py-5 text-xs text-gray-400 font-bold">{i + 1}</td>
                  <td className="px-6 py-5 text-sm font-bold text-gray-800 group-hover:text-indigo-600 transition-colors">{agent.name}</td>
                  <td className="px-6 py-5 text-sm font-medium text-gray-600">{agent.vouchers}</td>
                  <td className="px-6 py-5 text-sm font-bold text-gray-800">{agent.revenue}</td>
                  <td className="px-6 py-5 text-sm font-bold text-green-600">{agent.profit}</td>
                  <td className="px-6 py-5">
                    <div className="flex items-center justify-center gap-1">
                      <span className={`text-xs font-bold flex items-center gap-1 ${agent.isGrowthPositive ? 'text-green-600' : 'text-red-500'}`}>
                        {agent.isGrowthPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingUp className="w-3 h-3 rotate-180" />}
                        {agent.growth}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-sm font-medium text-gray-600">{agent.tickets}</span>
                      {i % 3 === 2 && <AlertCircle className="w-3 h-3 text-red-500" />}
                    </div>
                  </td>
                  <td className="px-6 py-5 text-center text-sm font-medium text-gray-600">{agent.solved}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-6 border-t border-gray-100 flex items-center justify-between">
          <button className="flex items-center gap-1 text-xs font-bold text-gray-400 hover:text-gray-900 border border-gray-200 px-4 py-2 rounded-xl">
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5, '...', 24].map((n, i) => (
              <button 
                key={i} 
                className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold transition-all ${n === 1 ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-gray-400 hover:bg-gray-50'}`}
              >
                {n}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-1 text-xs font-bold text-gray-400 hover:text-gray-900 border border-gray-200 px-4 py-2 rounded-xl">
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 bg-indigo-50/80 flex justify-center border-t border-indigo-100">
          <button className="text-indigo-600 font-black text-[10px] uppercase tracking-[0.25em] hover:underline">View All Agents</button>
        </div>
      </div>
    </div>
  );
};

export default AllAgentsView;
