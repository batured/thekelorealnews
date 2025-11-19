import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { NewsCard } from './components/NewsCard';
import { fetchRealtimeNews } from './services/geminiService';
import { NewsArticle, Category, GroundingMetadata } from './types';
import { RefreshCw, AlertCircle, ExternalLink, Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [category, setCategory] = useState<string>(Category.ALL);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [groundingData, setGroundingData] = useState<GroundingMetadata | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const loadNews = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchRealtimeNews();
      if (response.error) {
        setError(response.error);
      } else {
        setArticles(response.articles);
        setGroundingData(response.groundingMetadata);
        setLastUpdated(new Date());
      }
    } catch (e) {
      setError("Failed to connect to Thekelo News Service.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNews();
    
    // Poll every 5 minutes for fresh news to avoid hitting quotas too hard while maintaining "live" feel
    const interval = setInterval(() => {
        loadNews();
    }, 300000); 

    return () => clearInterval(interval);
  }, [loadNews]);

  const filteredArticles = category === Category.ALL 
    ? articles 
    : articles.filter(a => a.category?.toLowerCase().includes(category.toLowerCase()) || a.rawText?.toLowerCase().includes(category.toLowerCase()));

  const breakingNews = articles.filter(a => a.isBreaking).map(a => a.headline);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header onMenuClick={() => setSidebarOpen(true)} />
      
      {/* Ticker for Breaking News */}
      {breakingNews.length > 0 && (
        <div className="ticker-wrap shadow-sm border-b border-emerald-800">
          <div className="ticker">
             {breakingNews.map((news, i) => (
               <div key={i} className="ticker__item">BREAKING: {news}</div>
             ))}
          </div>
        </div>
      )}

      <div className="flex-1 max-w-7xl w-full mx-auto flex">
        <Sidebar 
          selectedCategory={category} 
          onSelectCategory={setCategory}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-hidden">
           <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
             <div>
                <h2 className="text-2xl font-serif font-bold text-gray-900">
                  {category === Category.ALL ? 'Latest Headlines' : `${category} News`}
                </h2>
                <p className="text-sm text-gray-500 mt-1 flex items-center">
                   {lastUpdated ? `Last updated: ${lastUpdated.toLocaleTimeString()}` : 'Updating...'}
                   <span className="mx-2">•</span>
                   <span className="flex items-center gap-1 text-emerald-600 font-medium">
                     <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                     Live Feed
                   </span>
                </p>
             </div>
             
             <button 
               onClick={loadNews}
               disabled={loading}
               className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-emerald-600 transition-colors disabled:opacity-50"
             >
               {loading ? <Loader2 className="animate-spin" size={16} /> : <RefreshCw size={16} />}
               Refresh Feed
             </button>
           </div>

           {error && (
             <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-r-lg">
               <div className="flex">
                 <AlertCircle className="h-5 w-5 text-red-400" />
                 <div className="ml-3">
                   <p className="text-sm text-red-700">{error}</p>
                   <button onClick={loadNews} className="mt-2 text-sm font-medium text-red-700 underline">Try again</button>
                 </div>
               </div>
             </div>
           )}

           {loading && articles.length === 0 ? (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {[1, 2, 3, 4, 5, 6].map((n) => (
                 <div key={n} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 h-64 animate-pulse flex flex-col">
                    <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
                    <div className="flex-1 bg-gray-100 rounded mb-4"></div>
                    <div className="h-8 bg-gray-200 rounded w-full mt-auto"></div>
                 </div>
               ))}
             </div>
           ) : (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {filteredArticles.map((article) => (
                 <NewsCard key={article.id} article={article} />
               ))}
             </div>
           )}

           {/* Grounding / Sources Section */}
           {groundingData && groundingData.groundingChunks && (
             <div className="mt-12 bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                   <ShieldCheckIcon />
                   Verified Sources & Grounding
                </h4>
                <div className="flex flex-wrap gap-3">
                   {groundingData.groundingChunks.map((chunk, idx) => (
                      chunk.web?.uri ? (
                        <a 
                          key={idx} 
                          href={chunk.web.uri} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-emerald-50 rounded-lg text-xs text-gray-600 hover:text-emerald-700 border border-gray-200 transition-colors truncate max-w-xs"
                        >
                          <ExternalLink size={12} />
                          {chunk.web.title || new URL(chunk.web.uri).hostname}
                        </a>
                      ) : null
                   ))}
                </div>
             </div>
           )}
        </main>
      </div>
    </div>
  );
};

const ShieldCheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export default App;
