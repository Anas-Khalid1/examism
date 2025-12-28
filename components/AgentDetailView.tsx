
import React from 'react';
import { 
  ArrowLeft, Download, ChevronDown, Mail, Phone, MapPin, 
  ChevronLeft, ChevronRight, TrendingUp, Info
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';
import { MOCK_PERFORMANCE_DATA, MOCK_ORDERS } from '../constants';

interface AgentDetailViewProps {
  onBack: () => void;
}

const AgentDetailView: React.FC<AgentDetailViewProps> = ({ onBack }) => {
  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors text-sm font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </button>

      {/* Header Card */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-indigo-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-indigo-100">
            BP
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Bright Path Education</h2>
            <div className="flex items-center gap-3 text-sm text-gray-400 font-medium mt-1">
              <span>ID: #123</span>
              <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
              <span>Joined: Jan 30, 2025</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="bg-green-50 text-green-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">Active Agent</span>
          <button className="flex items-center gap-2 border border-gray-200 text-gray-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-50">
            <Download className="w-4 h-4" />
            Export
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (Stats & Chart & Table) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-2xl border-l-4 border-l-indigo-500 border border-gray-100 shadow-sm">
              <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Total Revenue</p>
              <h3 className="text-xl font-bold text-gray-900 mt-1">Rs. 50,000</h3>
              <p className="text-[10px] text-green-500 font-bold mt-1">+22.4% Last Month</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border-l-4 border-l-indigo-200 border border-gray-100 shadow-sm">
              <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Vouchers Bought</p>
              <h3 className="text-xl font-bold text-gray-900 mt-1">500</h3>
              <p className="text-[10px] text-gray-400 font-medium mt-1">Lifetime Value</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border-l-4 border-l-green-500 border border-gray-100 shadow-sm">
              <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Net Profit</p>
              <h3 className="text-xl font-bold text-gray-900 mt-1">Rs. 10,000</h3>
              <p className="text-[10px] text-gray-400 font-medium mt-1">Lifetime Value</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl border-l-4 border-l-purple-500 border border-gray-100 shadow-sm">
              <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Available Quarterly Points</p>
              <h3 className="text-xl font-bold text-gray-900 mt-1">Rs. 50,000</h3>
              <p className="text-[10px] text-green-500 font-bold mt-1">+22.4% Last Month</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border-l-4 border-l-blue-400 border border-gray-100 shadow-sm">
              <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Locked Quarterly Points</p>
              <h3 className="text-xl font-bold text-gray-900 mt-1">500</h3>
              <p className="text-[10px] text-gray-400 font-medium mt-1">Lifetime Value</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl border-l-4 border-l-pink-400 border border-gray-100 shadow-sm">
              <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Available Yearly Points</p>
              <h3 className="text-xl font-bold text-gray-900 mt-1">Rs. 50,000</h3>
              <p className="text-[10px] text-green-500 font-bold mt-1">+22.4% Last Month</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border-l-4 border-l-blue-600 border border-gray-100 shadow-sm">
              <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Locked Yearly Points</p>
              <h3 className="text-xl font-bold text-gray-900 mt-1">500</h3>
              <p className="text-[10px] text-gray-400 font-medium mt-1">Lifetime Value</p>
            </div>
          </div>

          {/* Sales Performance Chart */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Sales Performance (2025)</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_PERFORMANCE_DATA}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#9ca3af'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#9ca3af'}} />
                  <Tooltip 
                    contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#6366f1" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                    dot={{ r: 4, fill: '#6366f1', strokeWidth: 0 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Orders Table */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-bold text-gray-900">Recent Orders</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50/50 text-[10px] uppercase font-bold text-gray-400 tracking-widest border-b border-gray-100">
                  <tr>
                    <th className="px-6 py-4">No.</th>
                    <th className="px-6 py-4">Order ID</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Items</th>
                    <th className="px-6 py-4">Amount</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {MOCK_ORDERS.map((order, i) => (
                    <tr key={i} className="hover:bg-gray-50/50">
                      <td className="px-6 py-4 text-gray-400 font-medium">{i + 1}</td>
                      <td className="px-6 py-4 font-bold text-gray-800">{order.id}</td>
                      <td className="px-6 py-4 text-gray-600">{order.date}</td>
                      <td className="px-6 py-4 font-bold text-gray-800">{order.item}</td>
                      <td className="px-6 py-4 font-bold text-green-600">{order.amount}</td>
                      <td className="px-6 py-4">
                        <span className="text-green-600 text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-green-50 rounded">Completed</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 flex items-center justify-between border-t border-gray-100">
              <button className="flex items-center gap-1 text-xs font-bold text-gray-400 hover:text-gray-900">
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5, '...', 24].map((n, i) => (
                  <button key={i} className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${n === 1 ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-100'}`}>
                    {n}
                  </button>
                ))}
              </div>
              <button className="flex items-center gap-1 text-xs font-bold text-gray-400 hover:text-gray-900">
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 bg-indigo-50 flex justify-center border-t border-indigo-100">
              <button className="text-indigo-600 font-bold text-xs uppercase tracking-widest hover:underline">View All Orders</button>
            </div>
          </div>
        </div>

        {/* Right Column (Side Panels) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Contact Details */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-6">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Contact Details</h3>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="p-2 bg-gray-50 rounded-lg h-fit">
                  <Mail className="w-4 h-4 text-gray-400" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Email</p>
                  <p className="text-sm font-medium text-gray-700">contact@brightpatheducation.com</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="p-2 bg-gray-50 rounded-lg h-fit">
                  <Phone className="w-4 h-4 text-gray-400" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Phone</p>
                  <p className="text-sm font-medium text-gray-700">+92 367 2729178</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="p-2 bg-gray-50 rounded-lg h-fit">
                  <MapPin className="w-4 h-4 text-gray-400" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Address</p>
                  <p className="text-sm font-medium text-gray-700 leading-relaxed">Level 4, 122 Education Street, Main Gt Road, Gujranwala, 52250.</p>
                </div>
              </div>
            </div>
            <div className="pt-6 border-t border-gray-50">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">Contact Person Name</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center text-white text-sm font-bold">AB</div>
                <span className="text-sm font-bold text-gray-800">Abdul Basit</span>
              </div>
            </div>
          </div>

          {/* Support Tickets */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-6">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Support Tickets</h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full border-2 border-red-200 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                    </div>
                    <span className="text-xs font-bold text-gray-500 uppercase">Open Tickets</span>
                  </div>
                  <span className="text-lg font-bold text-gray-900">6</span>
                </div>
                <div className="flex gap-1 h-1.5">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="flex-1 bg-red-500 rounded-full"></div>
                  ))}
                  <div className="flex-[0.5] bg-gray-100 rounded-full"></div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full border-2 border-green-200 flex items-center justify-center">
                      <TrendingUp className="w-2.5 h-2.5 text-green-500" />
                    </div>
                    <span className="text-xs font-bold text-gray-500 uppercase">Solved Tickets</span>
                  </div>
                  <span className="text-lg font-bold text-gray-900">2</span>
                </div>
                <div className="flex gap-1 h-1.5">
                  {[...Array(2)].map((_, i) => (
                    <div key={i} className="flex-1 bg-green-500 rounded-full"></div>
                  ))}
                  <div className="flex-1 bg-gray-100 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Internal Notes */}
          <div className="bg-orange-50/50 rounded-2xl border border-orange-100 p-6 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Internal Notes</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Partner consistently orders high volume of PTE vouchers. Recently asked about TOEFL bulk discounts.
            </p>
            <div className="pt-4 flex items-center gap-2">
              <span className="text-xs font-bold text-orange-600">Next Review:</span>
              <span className="text-xs text-gray-600 font-medium">Feb 15, 2026</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentDetailView;
