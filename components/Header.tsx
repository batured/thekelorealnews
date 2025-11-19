import React from 'react';
import { Menu, Search, Bell, Radio } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center gap-4">
            <button 
              onClick={onMenuClick}
              className="p-2 rounded-md text-gray-500 hover:text-emerald-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-emerald-500 lg:hidden"
            >
              <Menu size={24} />
            </button>
            
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-emerald-600 p-1.5 rounded-lg">
                <Radio className="text-white" size={24} />
              </div>
              <span className="font-serif text-2xl font-bold text-emerald-900 tracking-tight">
                Thekelo<span className="text-emerald-600">News</span>
              </span>
            </div>

            <div className="hidden md:flex items-center space-x-8 ml-10">
              <a href="#" className="text-gray-900 font-medium border-b-2 border-emerald-500 px-1 pt-1 text-sm">Top Stories</a>
              <a href="#" className="text-gray-500 hover:text-gray-900 hover:border-gray-300 px-1 pt-1 text-sm font-medium transition-colors">Nigeria</a>
              <a href="#" className="text-gray-500 hover:text-gray-900 hover:border-gray-300 px-1 pt-1 text-sm font-medium transition-colors">World</a>
              <a href="#" className="text-gray-500 hover:text-gray-900 hover:border-gray-300 px-1 pt-1 text-sm font-medium transition-colors">Video</a>
            </div>
          </div>

          <div className="flex items-center gap-3">
             <div className="hidden sm:flex items-center bg-gray-100 rounded-full px-3 py-1.5">
               <Search size={18} className="text-gray-400" />
               <input 
                 type="text" 
                 placeholder="Search news..." 
                 className="bg-transparent border-none focus:outline-none text-sm ml-2 w-32 lg:w-48 text-gray-700"
               />
             </div>
             <button className="p-2 text-gray-500 hover:text-emerald-600 transition-colors relative">
               <Bell size={20} />
               <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
             </button>
          </div>
        </div>
      </div>
    </header>
  );
};
