
import React, { useState } from 'react';
import { THEMES } from '../constants';
import { ThemeMode, SearchResult } from '../types';
import { searchWordInfo } from '../services/geminiService';

interface AISearchProps {
  theme: ThemeMode;
}

const AISearch: React.FC<AISearchProps> = ({ theme }) => {
  const t = THEMES[theme];
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SearchResult | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setLoading(true);
    try {
      const info = await searchWordInfo(query);
      setResult(info);
    } catch (err) {
      alert("Search failed. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`p-6 rounded-2xl ${t.card} border ${t.border} transition-colors`}>
      <h3 className={`font-bold ${t.text} mb-4 flex items-center gap-2`}>
        <span className="p-1.5 rounded-lg bg-purple-500/10 text-purple-500">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L14.4 9.6H22L15.8 14.1L18.2 21.7L12 17.2L5.8 21.7L8.2 14.1L2 9.6H9.6L12 2Z" />
          </svg>
        </span>
        AI Smart Search
      </h3>

      <form onSubmit={handleSearch} className="relative mb-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search any word or concept..."
          className={`w-full px-4 py-3 rounded-xl border ${t.border} bg-transparent outline-none focus:ring-2 focus:ring-blue-500/20 text-sm`}
        />
        <button
          type="submit"
          disabled={loading}
          className={`absolute right-2 top-2 bottom-2 px-4 rounded-lg text-white font-medium text-xs transition-all shadow-md ${t.primary} disabled:opacity-50`}
        >
          {loading ? 'Thinking...' : 'Search'}
        </button>
      </form>

      {result && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div>
            <h4 className={`text-lg font-bold ${t.text}`}>{result.title}</h4>
            <p className={`text-sm mt-1 leading-relaxed ${t.secondary}`}>{result.definition}</p>
          </div>
          
          {result.etymology && (
            <div className={`p-3 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-transparent`}>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Origin</span>
              <p className={`text-xs italic ${t.secondary}`}>{result.etymology}</p>
            </div>
          )}

          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">Examples</span>
            <ul className="space-y-2">
              {result.examples.map((ex, i) => (
                <li key={i} className={`text-xs p-2 rounded-lg bg-blue-500/5 border-l-2 border-blue-500 ${t.text}`}>
                  "{ex}"
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default AISearch;
