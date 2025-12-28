import React from 'react';
import { useApp } from '../context'; 
import Sidebar from '../../components/Sidebar';
import AIAssistant from '../../components/AIAssistant';
import { RefreshCcw } from 'lucide-react';

interface AppLayoutProps {
  children: React.ReactNode;
  showHeader?: boolean;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children, showHeader = true }) => {
  const { isAISidebarOpen, closeAISidebar, openAISidebar } = useApp();

  return (
    <div className="min-h-screen bg-gray-50/50 flex overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <AIAssistant isOpen={isAISidebarOpen} onClose={closeAISidebar} />

        {showHeader && (
          <header className="bg-white border-b border-gray-100 sticky top-0 z-40 shrink-0">
            <div className="max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between">
              <div className="flex items-center gap-4">
                {/* Mobile menu button handled by Sidebar */}
              </div>

              <div className="flex items-center gap-4">
                <div className="hidden sm:flex items-center bg-gray-50 border border-gray-200 rounded-xl px-4 py-1.5 text-sm font-bold text-gray-500 cursor-pointer hover:bg-white transition-colors">
                  Jan 01 - Jan 28
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                <button
                  onClick={openAISidebar}
                  className="p-2.5 text-gray-400 hover:text-indigo-600 bg-gray-50 rounded-xl border border-transparent hover:border-indigo-100 transition-all"
                >
                  <RefreshCcw className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-black text-gray-900 leading-none">User XYZ</p>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-black mt-1">Admin</p>
                  </div>
                  <div className="relative group">
                    <img
                      src="https://picsum.photos/80/80?seed=dash"
                      alt="Profile"
                      className="w-10 h-10 rounded-xl border-2 border-indigo-100 shadow-sm cursor-pointer group-hover:border-indigo-300 transition-all"
                    />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </header>
        )}

        <main className="flex-1 overflow-y-auto pb-12">
          <div className="max-w-[1440px] mx-auto px-6 pt-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
