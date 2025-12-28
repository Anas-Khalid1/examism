
import React from 'react';
import { 
  ArrowLeft, Archive, ChevronLeft, ChevronRight, Download
} from 'lucide-react';
import { MOCK_VOUCHERS_INVENTORY } from '../constants';

interface VouchersInventoryViewProps {
  onBack: () => void;
}

const VouchersInventoryView: React.FC<VouchersInventoryViewProps> = ({ onBack }) => {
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
        <h1 className="text-3xl font-black text-gray-900">Vouchers Inventory</h1>
        <p className="text-gray-500 text-sm mt-1 font-semibold">Asset Breakdown by Voucher Type</p>
      </div>

      {/* KPI Card */}
      <div className="w-full max-w-sm">
        <div className="bg-[#e69f41] p-8 rounded-[32px] text-white shadow-xl shadow-orange-100 flex items-center justify-between relative overflow-hidden group">
          <div className="relative z-10">
            <p className="text-[10px] uppercase font-black text-orange-50 tracking-[0.2em] opacity-80">Total Inventory Value</p>
            <h3 className="text-3xl font-black mt-2">Rs. 1,500,000</h3>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md group-hover:scale-110 transition-transform">
            <Archive className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="space-y-6">
        <h2 className="text-xl font-black text-gray-900">Inventory Details</h2>
        
        <div className="bg-white border border-gray-100 rounded-[32px] shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-indigo-50/30 text-gray-400 uppercase text-[10px] font-black tracking-widest border-b border-gray-100">
                <tr>
                  <th className="px-8 py-5">Voucher Name</th>
                  <th className="px-8 py-5">Stock Quantity</th>
                  <th className="px-8 py-5">Unit Cost</th>
                  <th className="px-8 py-5">Total Value</th>
                  <th className="px-8 py-5 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {MOCK_VOUCHERS_INVENTORY.map((item, i) => (
                  <tr key={i} className="hover:bg-orange-50/10 transition-colors">
                    <td className="px-8 py-6 text-sm font-bold text-gray-800">{item.name}</td>
                    <td className="px-8 py-6 text-sm font-black text-gray-900">{item.quantity}</td>
                    <td className="px-8 py-6 text-sm font-bold text-gray-500">{item.unitCost}</td>
                    <td className="px-8 py-6 text-sm font-bold text-gray-800">{item.totalValue}</td>
                    <td className="px-8 py-6">
                      <div className="flex justify-center">
                        <span className={`
                          px-6 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border
                          ${item.status === 'Available' 
                            ? 'bg-green-50 text-green-600 border-green-100' 
                            : 'bg-red-50 text-red-600 border-red-100'}
                        `}>
                          {item.status}
                        </span>
                      </div>
                    </td>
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

export default VouchersInventoryView;
