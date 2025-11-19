import React from 'react';
import { Category } from '../types';
import { Home, Briefcase, Globe, Cpu, Activity, Film, TrendingUp } from 'lucide-react';

interface SidebarProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ selectedCategory, onSelectCategory, isOpen, onClose }) => {
  
  const menuItems = [
    { id: Category.ALL, label: 'Top Stories', icon: Home },
    { id: Category.POLITICS, label: 'Politics', icon: Globe },
    { id: Category.BUSINESS, label: 'Business', icon: TrendingUp },
    { id: Category.SPORTS, label: 'Sports', icon: Activity },
    { id: Category.TECH, label: 'Technology', icon: Cpu },
    { id: Category.ENTERTAINMENT, label: 'Entertainment', icon: Film },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-gray-600 bg-opacity-75 z-40 transition-opacity lg:hidden ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      ></div>

      {/* Sidebar Container */}
      <div className={`fixed inset-y-0 left-0 flex flex-col w-64 bg-white border-r border-gray-200 z-50 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:h-auto lg:z-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-16 flex items-center px-6 border-b border-gray-200 lg:hidden">
           <span className="font-serif text-xl font-bold text-emerald-900">Thekelo News</span>
        </div>
        
        <div className="flex-1 flex flex-col overflow-y-auto py-4">
          <nav className="px-3 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = selectedCategory === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelectCategory(item.id);
                    if (window.innerWidth < 1024) onClose();
                  }}
                  className={`w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-emerald-50 text-emerald-700' 
                      : 'text-gray-700 hover:bg-gray-50 hover:text-emerald-600'
                  }`}
                >
                  <Icon size={20} className={`mr-3 ${isActive ? 'text-emerald-600' : 'text-gray-400 group-hover:text-emerald-500'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="mt-8 px-6">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Locations</h3>
            <div className="space-y-3">
               <label className="flex items-center space-x-3 cursor-pointer">
                 <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                 <span className="text-sm text-gray-600 hover:text-gray-900">Lagos</span>
               </label>
               <label className="flex items-center space-x-3 cursor-pointer">
                 <span className="w-2 h-2 rounded-full bg-gray-300"></span>
                 <span className="text-sm text-gray-600 hover:text-gray-900">Abuja</span>
               </label>
               <label className="flex items-center space-x-3 cursor-pointer">
                 <span className="w-2 h-2 rounded-full bg-gray-300"></span>
                 <span className="text-sm text-gray-600 hover:text-gray-900">Port Harcourt</span>
               </label>
            </div>
          </div>
        </div>
        
        <div className="p-4 border-t border-gray-200">
           <div className="bg-emerald-900 rounded-xl p-4 text-center">
             <p className="text-emerald-100 text-xs mb-2">Get the mobile app</p>
             <button className="w-full py-2 bg-white text-emerald-900 text-xs font-bold rounded-lg shadow-sm hover:bg-emerald-50">Download Now</button>
           </div>
        </div>
      </div>
    </>
  );
};
