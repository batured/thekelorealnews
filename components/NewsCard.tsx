import React from 'react';
import { NewsArticle } from '../types';
import { Clock, Share2, ExternalLink, ShieldCheck } from 'lucide-react';

interface NewsCardProps {
  article: NewsArticle;
}

export const NewsCard: React.FC<NewsCardProps> = ({ article }) => {
  const getCategoryColor = (cat: string) => {
    switch (cat?.toLowerCase()) {
      case 'politics': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'sports': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'business': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'entertainment': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'tech': return 'bg-cyan-100 text-cyan-800 border-cyan-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 flex flex-col h-full overflow-hidden group">
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-3">
          <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase tracking-wider border ${getCategoryColor(article.category)}`}>
            {article.category || 'General'}
          </span>
          {article.isBreaking && (
            <span className="flex items-center gap-1 text-red-600 text-xs font-bold animate-pulse">
              <span className="w-2 h-2 bg-red-600 rounded-full"></span>
              LIVE
            </span>
          )}
        </div>
        
        <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight group-hover:text-emerald-700 transition-colors">
          {article.headline}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-1">
          {article.summary}
        </p>
        
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50">
          <div className="flex items-center gap-2">
             {/* Placeholder for source logo logic */}
             <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-500">
                {article.source.substring(0, 1)}
             </div>
             <div className="flex flex-col">
               <span className="text-xs font-semibold text-gray-700 flex items-center gap-1">
                 {article.source}
                 <ShieldCheck size={12} className="text-emerald-500" />
               </span>
               <span className="text-[10px] text-gray-400 flex items-center gap-1">
                 <Clock size={10} />
                 Just now
               </span>
             </div>
          </div>
          
          <div className="flex gap-2">
            <button className="p-1.5 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-full transition-colors" title="Share">
              <Share2 size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
