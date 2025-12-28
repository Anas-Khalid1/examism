
import React from 'react';
import { 
  ArrowLeft, Building2, Calendar, Clock, AlertCircle, TrendingUp
} from 'lucide-react';
import { MOCK_LOAN_FUNDS, MOCK_LOAN_REPAYMENTS } from '../constants';

interface LoanDetailsViewProps {
  onBack: () => void;
}

const LoanDetailsView: React.FC<LoanDetailsViewProps> = ({ onBack }) => {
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
        <h1 className="text-3xl font-black text-gray-900">Loan Details (US)</h1>
        <p className="text-gray-500 text-sm mt-1 font-semibold">Manage your debt obligations and schedule</p>
      </div>

      {/* Main Loan Info Card */}
      <div className="bg-[#4f46e5] p-8 rounded-[32px] text-white shadow-2xl shadow-indigo-100 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group">
        {/* Abstract background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-white/10 transition-colors" />
        
        <div className="relative z-10 flex-1 w-full">
          <div className="flex items-center gap-3 opacity-80">
            <Building2 className="w-5 h-5" />
            <span className="text-sm font-black uppercase tracking-widest">Chase Bank</span>
          </div>
          <h2 className="text-5xl font-black mt-4">$ 100,000</h2>
          
          <div className="flex flex-wrap gap-3 mt-6">
            <span className="bg-white/20 px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider backdrop-blur-md">
              Interest: 5.6%
            </span>
            <span className="bg-white/20 px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider backdrop-blur-md">
              Term: 24 months
            </span>
          </div>
        </div>

        <div className="relative z-10 bg-white/10 border border-white/20 p-6 rounded-[24px] backdrop-blur-xl w-full md:w-auto min-w-[240px]">
          <p className="text-[10px] uppercase font-black tracking-[0.2em] opacity-80 mb-2">Next Payment Due</p>
          <div className="flex items-center justify-between gap-8">
            <div>
              <p className="text-2xl font-black">Feb 20, 2026</p>
              <p className="text-sm font-bold opacity-70 mt-1">$ 5000.00</p>
            </div>
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Lists Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-12">
        {/* Funds Received History */}
        <div className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm flex flex-col h-full">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-green-50 rounded-xl">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-lg font-black text-gray-900">Funds Received History</h3>
          </div>

          <div className="space-y-4 flex-1">
            {MOCK_LOAN_FUNDS.map((fund, i) => (
              <div key={i} className="flex items-center justify-between p-6 bg-gray-50/50 border border-gray-100 rounded-[24px] group hover:border-green-100 hover:bg-green-50/10 transition-all">
                <div>
                  <p className="text-sm font-black text-gray-800">{fund.date}</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{fund.id}</p>
                </div>
                <p className="text-xl font-black text-green-600 tracking-tight">{fund.amount}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Repayments */}
        <div className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm flex flex-col h-full">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-orange-50 rounded-xl">
              <Clock className="w-5 h-5 text-orange-600" />
            </div>
            <h3 className="text-lg font-black text-gray-900">Upcoming Repayments</h3>
          </div>

          <div className="space-y-4 flex-1">
            {MOCK_LOAN_REPAYMENTS.map((repayment, i) => (
              <div key={i} className="flex items-center justify-between p-6 bg-gray-50/50 border border-gray-100 rounded-[24px] group hover:border-indigo-100 hover:bg-indigo-50/10 transition-all">
                <div className="flex flex-col gap-2">
                  <p className="text-sm font-black text-gray-800">{repayment.date}</p>
                  <span className={`
                    inline-flex items-center px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-[0.1em] border w-fit
                    ${repayment.status === 'UPCOMING' 
                      ? 'bg-orange-50 text-orange-600 border-orange-100' 
                      : 'bg-indigo-50 text-indigo-600 border-indigo-100'}
                  `}>
                    {repayment.status}
                  </span>
                </div>
                <p className="text-xl font-black text-gray-500 tracking-tight">{repayment.amount}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoanDetailsView;
