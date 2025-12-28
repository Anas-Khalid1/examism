import React from 'react';
import { Menu, ChevronDown, RefreshCcw } from 'lucide-react';
import { useApp } from '../../context';
import { View } from '../../types';

interface HeaderProps {
  title?: string;
  subtitle?: string;
}

const Header: React.FC<HeaderProps> = () => {
  const { user, isSidebarOpen, openSidebar, toggleAISidebar, currentView } = useApp();

  const formatViewName = (view: View) => {
    return view.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-40 shrink-0">
      <div className="max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={openSidebar}
            className="lg:hidden p-2 text-gray-500 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-2 lg:hidden cursor-pointer">
            <img
              src="https://raw.githubusercontent.com/examism/assets/main/logo.png"
              alt="examism"
              className="h-8 w-auto object-contain"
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

          <div className="hidden lg:flex items-center gap-2">
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">
              Dashboard / <span className="text-indigo-600 font-black">{formatViewName(currentView)}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center bg-gray-50 border border-gray-200 rounded-xl px-4 py-1.5 text-sm font-bold text-gray-500 cursor-pointer hover:bg-white transition-colors">
            Jan 01 - Jan 28
            <ChevronDown className="w-4 h-4 ml-2" />
          </div>

          <button
            onClick={toggleAISidebar}
            className="p-2.5 text-gray-400 hover:text-indigo-600 bg-gray-50 rounded-xl border border-transparent hover:border-indigo-100 transition-all"
          >
            <RefreshCcw className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-black text-gray-900 leading-none">{user.name}</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest font-black mt-1">{user.role}</p>
            </div>

            <div className="relative group">
              <img
                src={user.avatar}
                alt="Profile"
                className="w-10 h-10 rounded-xl border-2 border-indigo-100 shadow-sm cursor-pointer group-hover:border-indigo-300 transition-all"
              />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
