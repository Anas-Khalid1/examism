import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart as RechartsPieChart, Pie, Cell,
} from 'recharts';
import {
  Search, RefreshCcw, Download, Sparkles, ChevronDown,
  ChevronLeft, ChevronRight, LayoutDashboard,
  Wallet, TrendingUp, CreditCard, Banknote, Building2, Users
} from 'lucide-react';
import { AppProvider, useApp } from './src/context';
import MetricCard from './components/MetricCard';
import AgentDetailView from './components/AgentDetailView';
import AllAgentsView from './components/AllAgentsView';
import TotalProfitView from './components/TotalProfitView';
import TotalExpensesView from './components/TotalExpensesView';
import TotalRevenueView from './components/TotalRevenueView';
import TransitAmountsView from './components/TransitAmountsView';
import VouchersInventoryView from './components/VouchersInventoryView';
import LoanDetailsView from './components/LoanDetailsView';
import AppLayout from './src/components/AppLayout';
import { MOCK_CHART_DATA, MOCK_AGENTS } from './constants';

// Dashboard content component (uses context)
const DashboardContent: React.FC = () => {
  const { openAISidebar, navigateTo, setActiveTab, activeTab } = useApp();

  const donutData = [
    { name: 'Quarterly Points', value: 74, color: '#3b82f6' },
    { name: 'Yearly Points', value: 26, color: '#f97316' },
  ];

  const agentVolumeData = [
    { name: '0-20', value: 30 },
    { name: '21-40', value: 105 },
    { name: '41-60', value: 70 },
    { name: '61-80', value: 90 },
    { name: '81-100', value: 100 },
    { name: '101-120', value: 45 },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Title & Actions */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900">Financial Overview</h1>
          <p className="text-gray-500 text-sm mt-1 font-semibold">Track revenue, expenses and agent performances</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={openAISidebar}
            className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-95"
          >
            <Sparkles className="w-4 h-4" />
            Ask AI Analysis
          </button>
          <button className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-6 py-2.5 rounded-xl font-black hover:bg-gray-50 transition-all shadow-sm active:scale-95">
            <Download className="w-4 h-4" />
            Export
            <ChevronDown className="w-4 h-4 ml-1" />
          </button>
        </div>
      </div>

      {/* Section: Overall Financials */}
      <section className="space-y-4">
        <h2 className="text-lg font-black text-gray-800 flex items-center gap-2">
          Overall Financials
          <div className="h-px bg-gray-200 flex-1 ml-4 opacity-50"></div>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div onClick={() => navigateTo('total-revenue')} className="cursor-pointer transition-transform hover:scale-105 active:scale-95">
            <MetricCard label="Total Revenue" value="Rs. 50,000" icon={<TrendingUp className="w-5 h-5" />} accentColor="border-l-indigo-500" />
          </div>
          <div onClick={() => navigateTo('total-expenses')} className="cursor-pointer transition-transform hover:scale-105 active:scale-95">
            <MetricCard label="Total Expense" value="Rs. 50,000" icon={<CreditCard className="w-5 h-5" />} accentColor="border-l-red-500" iconColor="text-red-600" />
          </div>
          <div onClick={() => navigateTo('total-profit')} className="cursor-pointer transition-transform hover:scale-105 active:scale-95">
            <MetricCard label="Total Profit" value="Rs. 50,000" icon={<Wallet className="w-5 h-5" />} accentColor="border-l-green-500" iconColor="text-green-600" />
          </div>
          <MetricCard label="Net Margin" value="34.4%" icon={<LayoutDashboard className="w-5 h-5" />} accentColor="border-l-gray-400" iconColor="text-gray-600" />
        </div>
      </section>

      {/* Section: Assets vs Liabilities */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">Assets & Liquidity</h3>
          <div className="space-y-4">
            <div onClick={() => navigateTo('vouchers-inventory')} className="cursor-pointer transition-transform hover:scale-105 active:scale-95">
              <MetricCard label="Voucher Inventory Value" value="Rs. 50,000" icon={<Building2 className="w-5 h-5" />} iconColor="text-orange-600" />
            </div>
            <div onClick={() => navigateTo('transit-amounts')} className="cursor-pointer transition-transform hover:scale-105 active:scale-95">
              <MetricCard label="Transit Amount" value="Rs. 50,000" icon={<RefreshCcw className="w-5 h-5" />} iconColor="text-cyan-600" />
            </div>
            <div className="grid grid-cols-1 gap-4">
              <div onClick={() => navigateTo('loan-details')} className="cursor-pointer transition-transform hover:scale-105 active:scale-95">
                <MetricCard label="US Bank" value="Rs. 50,000" isCompact />
              </div>
              <MetricCard label="AUS Bank" value="Rs. 50,000" isCompact />
            </div>
            <MetricCard label="PAK Bank" value="Rs. 50,000" isCompact />
          </div>
        </div>

        <div className="lg:col-span-6 bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-black text-gray-900">Revenue vs Profit</h3>
            <div className="text-[10px] font-black text-gray-400 bg-gray-50 px-3 py-1 rounded-lg border border-gray-100 uppercase tracking-widest">
              Last 6 months
            </div>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9ca3af', fontWeight: 'bold' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9ca3af', fontWeight: 'bold' }} />
                <Tooltip cursor={{ fill: '#f9fafb' }} contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', padding: '12px' }} />
                <Bar dataKey="revenue" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={16} />
                <Bar dataKey="profit" fill="#fb923c" radius={[6, 6, 0, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <button
            onClick={() => navigateTo('total-profit')}
            className="w-full mt-6 py-3 bg-indigo-50 text-indigo-600 text-[10px] font-black rounded-xl hover:bg-indigo-100 transition-colors uppercase tracking-[0.25em]"
          >
            View Detailed Breakdown
          </button>
        </div>

        <div className="lg:col-span-3 space-y-6">
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">Liabilities & Net Worth</h3>
          <div className="space-y-4">
            <MetricCard label="Total Net Worth" value="Rs. 50,000" icon={<Banknote className="w-8 h-8 text-white" />} bgColor="bg-gradient-to-r from-[#4E4ADC] to-[#6B42D5] text-white" iconColor=" " accentColor="border-l-indigo-400" />
            <MetricCard label="Total Debt" value="Rs. 50,000" icon={<CreditCard className="w-5 h-5 text-red-600" />} iconColor="text-red-100" accentColor="border-l-red-400" />
            <div className="grid grid-cols-1 gap-4">
              <div onClick={() => navigateTo('loan-details')} className="cursor-pointer transition-transform hover:scale-105 active:scale-95">
                <MetricCard label="Loan (US Bank)" value="Rs. 50,000" isCompact />
              </div>
              <MetricCard label="Loan (AUS Bank)" value="Rs. 50,000" isCompact />
            </div>
          </div>
        </div>
      </div>

      {/* Section: Voucher Analytics */}
      <section className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm space-y-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-2.5 bg-indigo-50 rounded-xl">
              <LayoutDashboard className="w-6 h-6 text-indigo-600" />
            </div>
            <h2 className="text-2xl font-black text-gray-900">Voucher Analytics</h2>
          </div>
          <div className="flex flex-1 max-w-md items-center bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 group focus-within:bg-white transition-all">
            <Search className="w-4 h-4 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
            <input type="text" placeholder="Search Voucher..." className="bg-transparent border-none focus:ring-0 text-sm ml-2 w-full font-bold text-gray-700" />
          </div>
          <div className="flex bg-gray-100 p-1.5 rounded-xl border border-gray-200">
            {['Pearson PTE', 'TOEFL', 'DuoLingo'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 text-[10px] font-black uppercase tracking-wider rounded-lg transition-all ${activeTab === tab ? 'bg-white text-indigo-600 shadow-lg shadow-gray-200' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
          <MetricCard label="Total Revenue" value="Rs. 50,000" isCompact />
          <MetricCard label="Total Profit" value="Rs. 50,000" isCompact />
          <MetricCard label="Net Margin" value="13.1%" isCompact />
          <MetricCard label="Vouchers Sold" value="15,429" isCompact />
          <MetricCard label="Gr. Profit/Unit" value="Rs. 1,300" isCompact />
          <MetricCard label="Net Profit/Unit" value="Rs. 1,000" isCompact />
          <MetricCard label="Active Agents" value="84" isCompact />
          <MetricCard label="Blocked Q-Points" value="Rs. 50,000" isCompact />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-black text-gray-900">Agent Purchase Volume Distribution</h3>
              <div className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-4 py-1.5 rounded-xl uppercase tracking-[0.15em] border border-indigo-100 shadow-sm">PTE Academic</div>
            </div>
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={agentVolumeData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9ca3af', fontWeight: 'bold' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9ca3af', fontWeight: 'bold' }} />
                  <Tooltip cursor={{ fill: '#f9fafb' }} contentStyle={{ borderRadius: '16px', border: 'none' }} />
                  <Bar dataKey="value" fill="#4f46e5" radius={[8, 8, 0, 0]} barSize={48} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <button className="w-full py-3 bg-indigo-50 text-indigo-600 text-[10px] font-black rounded-xl uppercase tracking-[0.3em] hover:bg-indigo-100 transition-colors">Details</button>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <h3 className="font-black text-gray-900 text-center text-sm uppercase tracking-widest">Points Distribution</h3>
            <div className="h-[240px] relative">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <Pie
                    data={donutData}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={85}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {donutData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </RechartsPieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                  <p className="text-3xl font-black text-gray-800">100%</p>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-0.5">Total Points</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between text-[11px] font-black uppercase tracking-wider">
                <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500 shadow-sm shadow-blue-200"></div> Quarterly Points</span>
                <span className="text-gray-900">Rs. 1,000,000</span>
              </div>
              <div className="flex justify-between text-[11px] font-black uppercase tracking-wider">
                <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-orange-500 shadow-sm shadow-orange-200"></div> Yearly Points</span>
                <span className="text-gray-900">Rs. 75,000</span>
              </div>
              <div className="pt-6 border-t border-gray-100 space-y-4">
                <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100 border-l-4 border-l-blue-500 shadow-sm">
                  <p className="text-[9px] text-gray-400 uppercase font-black tracking-[0.2em]">Quarterly Distribution</p>
                  <p className="text-xl font-black text-gray-900 mt-1">Rs. 50,000</p>
                  <p className="text-[10px] text-gray-400 italic font-bold mt-1">Est. Value (2025)</p>
                </div>
                <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100 border-l-4 border-l-orange-500 shadow-sm">
                  <p className="text-[9px] text-gray-400 uppercase font-black tracking-[0.2em]">Yearly Distribution</p>
                  <p className="text-xl font-black text-gray-900 mt-1">Rs. 50,000</p>
                  <p className="text-[10px] text-gray-400 italic font-bold mt-1">Est. Value (2025)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Data by Agents Table */}
      <section className="bg-white border border-gray-100 rounded-3xl shadow-sm overflow-hidden mb-12">
        <div className="p-8 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-2.5 bg-orange-50 rounded-xl text-orange-600">
              <Users className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-black text-gray-900 cursor-pointer hover:text-indigo-600 transition-colors" onClick={() => navigateTo('all-agents')}>Data by Agents</h2>
          </div>
          <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 w-full max-sm group focus-within:bg-white transition-all">
            <Search className="w-4 h-4 text-gray-400 group-focus-within:text-indigo-600" />
            <input type="text" placeholder="Search Agents..." className="bg-transparent border-none focus:ring-0 text-sm ml-2 w-full font-bold text-gray-700" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50/50 text-gray-400 uppercase text-[10px] font-black tracking-[0.2em] border-b border-gray-100">
              <tr>
                <th className="px-8 py-5">No.</th>
                <th className="px-8 py-5">Agent Name</th>
                <th className="px-8 py-5">No. of Vouchers</th>
                <th className="px-8 py-5">Revenue</th>
                <th className="px-8 py-5">Profit</th>
                <th className="px-8 py-5">Growth (MOM)</th>
                <th className="px-8 py-5">Tickets</th>
                <th className="px-8 py-5 text-center">Solved</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {MOCK_AGENTS.map((agent, i) => (
                <tr
                  key={i}
                  className="hover:bg-indigo-50/30 transition-all cursor-pointer group"
                  onClick={() => agent.name === 'Bright Path Education' && navigateTo('agent-detail')}
                >
                  <td className="px-8 py-6 text-xs text-gray-400 font-black">{i + 1}</td>
                  <td className="px-8 py-6 text-sm font-black text-gray-800 group-hover:text-indigo-600 transition-colors">{agent.name}</td>
                  <td className="px-8 py-6 text-sm font-bold text-gray-600">{agent.vouchers}</td>
                  <td className="px-8 py-6 text-sm font-black text-gray-800">{agent.revenue}</td>
                  <td className="px-8 py-6 text-sm font-black text-green-600">{agent.profit}</td>
                  <td className="px-8 py-6">
                    <span className={`text-xs font-black flex items-center gap-1.5 ${agent.isGrowthPositive ? 'text-green-600' : 'text-red-500'}`}>
                      {agent.isGrowthPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingUp className="w-3.5 h-3.5 rotate-180" />}
                      {agent.growth}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-sm font-bold text-gray-600">{agent.tickets}</td>
                  <td className="px-8 py-6 text-sm font-bold text-gray-600 text-center">{agent.solved}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-8 border-t border-gray-100 flex items-center justify-between">
          <button className="flex items-center gap-1 text-xs font-black text-gray-400 hover:text-gray-900 border border-gray-200 px-4 py-2 rounded-xl shadow-sm transition-all hover:border-gray-300">
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5, '...', 24].map((n, i) => (
              <button
                key={i}
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-black transition-all ${n === 1 ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-gray-400 hover:bg-gray-100 hover:text-gray-700'}`}
              >
                {n}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-1 text-xs font-black text-gray-400 hover:text-gray-900 border border-gray-200 px-4 py-2 rounded-xl shadow-sm transition-all hover:border-gray-300">
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 bg-indigo-50/80 flex justify-center border-t border-indigo-100">
          <button
            onClick={() => navigateTo('all-agents')}
            className="text-indigo-600 font-black text-[10px] uppercase tracking-[0.3em] hover:underline"
          >
            View All Agents
          </button>
        </div>
      </section>
    </div>
  );
};

// View router component
const ViewRouter: React.FC = () => {
  const { currentView, navigateTo } = useApp();

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardContent />;
      case 'agent-detail':
        return <AgentDetailView onBack={() => navigateTo('dashboard')} />;
      case 'all-agents':
        return <AllAgentsView onBack={() => navigateTo('dashboard')} onSelectAgent={() => navigateTo('agent-detail')} />;
      case 'total-profit':
        return <TotalProfitView onBack={() => navigateTo('dashboard')} />;
      case 'total-expenses':
        return <TotalExpensesView onBack={() => navigateTo('dashboard')} />;
      case 'total-revenue':
        return <TotalRevenueView onBack={() => navigateTo('dashboard')} />;
      case 'transit-amounts':
        return <TransitAmountsView onBack={() => navigateTo('dashboard')} />;
      case 'vouchers-inventory':
        return <VouchersInventoryView onBack={() => navigateTo('dashboard')} />;
      case 'loan-details':
        return <LoanDetailsView onBack={() => navigateTo('dashboard')} />;
      default:
        return <DashboardContent />;
    }
  };

  return (
    <AppLayout>
      {renderView()}
    </AppLayout>
  );
};

// Main App component
const App: React.FC = () => {
  return (
    <AppProvider>
      <ViewRouter />
    </AppProvider>
  );
};

export default App;
