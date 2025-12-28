
import React from 'react';
import {
  LayoutDashboard,
  Users,
  Wallet,
  UserCircle,
  X,
  ChevronRight,
  Settings,
  HelpCircle,
  LogOut,
  CreditCard,
  BarChart3,
  RefreshCcw,
  Package,
  Landmark
} from 'lucide-react';
import { useApp } from '@/src/context';
import { View, MenuItem } from '@/src/types';
import { logo } from '@/src/assets';

const menuItems: MenuItem[] = [
  { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
  { id: 'all-agents', label: 'All Agents', icon: Users },
  { id: 'vouchers-inventory', label: 'Vouchers Inventory', icon: Package },
  { id: 'loan-details', label: 'Loan Details', icon: Landmark },
  { id: 'total-revenue', label: 'Revenue History', icon: BarChart3 },
  { id: 'total-profit', label: 'Profit History', icon: Wallet },
  { id: 'total-expenses', label: 'Expense History', icon: CreditCard },
  { id: 'transit-amounts', label: 'Transit Amounts', icon: RefreshCcw },
  { id: 'agent-detail', label: 'Agent Details', icon: UserCircle, sub: 'Bright Path' },
];

const Sidebar: React.FC = () => {
  const { isSidebarOpen, closeSidebar, navigateTo, currentView } = useApp();

  return (
    <>
      {/* Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 lg:hidden transition-opacity"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 w-72 bg-white border-r border-gray-100 z-50
        transform transition-transform duration-300 ease-in-out shadow-2xl lg:shadow-none
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:static lg:block'}
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="h-16 flex items-center justify-between px-6 border-b border-gray-50 lg:border-none">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigateTo('dashboard')}>
              <img
                src={logo}
                alt="examism"
                className="h-20 w-auto object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    const span = document.createElement('span');
                    span.className = "text-lg font-black text-slate-800 tracking-tighter";
                    span.innerText = "examism";
                    parent.appendChild(span);
                  }
                }}
              />
            </div>
            <button onClick={closeSidebar} className="lg:hidden p-2 text-gray-400 hover:text-gray-600">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-8 space-y-1 overflow-y-auto">
            <p className="px-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Main Menu</p>
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    navigateTo(item.id);
                    closeSidebar();
                  }}
                  className={`
                    w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all group
                    ${isActive
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}
                  `}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-indigo-600'}`} />
                    <div className="text-left">
                      <p className="text-sm font-bold leading-none">{item.label}</p>
                      {item.sub && <p className={`text-[10px] mt-1 ${isActive ? 'text-indigo-100' : 'text-gray-400'}`}>{item.sub}</p>}
                    </div>
                  </div>
                  {isActive && <ChevronRight className="w-4 h-4 text-indigo-200" />}
                </button>
              );
            })}

            <div className="pt-8 space-y-1">
              <p className="px-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Secondary</p>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 transition-all">
                <Settings className="w-5 h-5 text-gray-400" />
                <span className="text-sm font-bold">Settings</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 transition-all">
                <HelpCircle className="w-5 h-5 text-gray-400" />
                <span className="text-sm font-bold">Help Center</span>
              </button>
            </div>
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-gray-50">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all">
              <LogOut className="w-5 h-5" />
              <span className="text-sm font-bold">Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
