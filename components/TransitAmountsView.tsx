
import React from 'react';
import { 
  ArrowLeft, ArrowLeftRight, ChevronLeft, ChevronRight, RefreshCw, FileText
} from 'lucide-react';
import { MOCK_TRANSIT_TRANSFERS } from '../constants';

interface TransitAmountsViewProps {
  onBack: () => void;
}

const TransitAmountsView: React.FC<TransitAmountsViewProps> = ({ onBack }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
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
        <h1 className="text-3xl font-black text-gray-900">Transit Amounts</h1>
        <p className="text-gray-500 text-sm mt-1 font-semibold">Track pending outgoing transfers</p>
      </div>

      {/* KPI & Sync Section */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Total in Transit Card */}
        <div className="flex-1 max-w-sm bg-[#4a9fb8] p-8 rounded-[32px] text-white shadow-xl shadow-cyan-100 flex items-center justify-between relative overflow-hidden group">
          <div className="relative z-10">
            <p className="text-[10px] uppercase font-black text-cyan-50 tracking-[0.2em] opacity-80">Total in Transit</p>
            <h3 className="text-3xl font-black mt-2">Rs. 200,000</h3>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md group-hover:scale-110 transition-transform">
            <ArrowLeftRight className="w-6 h-6 text-white" />
          </div>
        </div>

        {/* Sync Info Card */}
        <div className="flex-[2] bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.15em] mb-2">Sync latest transfer data from your finance sheet</p>
            <div className="inline-flex items-center gap-2 bg-gray-50 px-4 py-2.5 rounded-xl border border-gray-200">
              <FileText className="w-4 h-4 text-green-600" />
              <span className="text-sm font-bold text-gray-700">Import from Google Sheets</span>
            </div>
          </div>
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center border border-gray-100 opacity-20">
             <RefreshCw className="w-6 h-6 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="space-y-6">
        <h2 className="text-xl font-black text-gray-900">Pending Transfers</h2>
        
        <div className="bg-white border border-gray-100 rounded-[32px] shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-indigo-50/30 text-gray-400 uppercase text-[10px] font-black tracking-widest border-b border-gray-100">
                <tr>
                  <th className="px-8 py-5">Date</th>
                  <th className="px-8 py-5">Recipient</th>
                  <th className="px-8 py-5">Amount</th>
                  <th className="px-8 py-5 text-center">Status</th>
                  <th className="px-8 py-5 text-right">Expected Transfer Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {MOCK_TRANSIT_TRANSFERS.map((tx, i) => (
                  <tr key={i} className="hover:bg-cyan-50/10 transition-colors">
                    <td className="px-8 py-6 text-sm font-bold text-gray-500">{tx.date}</td>
                    <td className="px-8 py-6 text-sm font-bold text-gray-800">{tx.recipient}</td>
                    <td className="px-8 py-6 text-sm font-black text-gray-900">{tx.amount}</td>
                    <td className="px-8 py-6">
                      <div className="flex justify-center">
                        <span className={`
                          flex items-center gap-2 px-6 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border
                          ${tx.status === 'Initiated' 
                            ? 'bg-blue-50 text-blue-600 border-blue-100' 
                            : 'bg-cyan-50 text-cyan-600 border-cyan-100'}
                        `}>
                          <RefreshCw className={`w-3 h-3 ${tx.status === 'Processing' ? 'animate-spin' : ''}`} />
                          {tx.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-sm font-bold text-gray-500 text-right">{tx.expectedDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-8 border-t border-gray-100 flex items-center justify-between">
            <button className="flex items-center gap-1 text-xs font-black text-gray-400 hover:text-gray-900 border border-gray-200 px-4 py-2 rounded-xl transition-all hover:bg-gray-50 shadow-sm">
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5, '...', 24].map((n, i) => (
                <button 
                  key={i} 
                  className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-black transition-all ${n === 1 ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-gray-400 hover:bg-gray-50'}`}
                >
                  {n}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-1 text-xs font-black text-gray-400 hover:text-gray-900 border border-gray-200 px-4 py-2 rounded-xl transition-all hover:bg-gray-50 shadow-sm">
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 bg-indigo-50/80 flex justify-center border-t border-indigo-100">
            <button className="text-indigo-600 font-black text-[10px] uppercase tracking-[0.25em] hover:underline">View All Transactions</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransitAmountsView;
