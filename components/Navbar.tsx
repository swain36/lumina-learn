
import React, { useState } from 'react';
import { ThemeMode } from '../types';
import { THEMES } from '../constants';

interface NavbarProps {
  theme: ThemeMode;
  setTheme: (t: ThemeMode) => void;
  onLoadVideo: (url: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ theme, setTheme, onLoadVideo }) => {
  const [videoUrl, setVideoUrl] = useState('');
  const t = THEMES[theme];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (videoUrl.trim()) {
      onLoadVideo(videoUrl.trim());
    }
  };

  return (
    <nav className={`sticky top-0 z-50 px-6 py-4 border-b ${t.card} ${t.border} backdrop-blur-md bg-opacity-80 flex flex-col md:flex-row items-center justify-between gap-4 transition-colors`}>
      <div className="flex items-center gap-2">
        <div className={`p-2 rounded-lg ${t.primary} text-white`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>
        <span className={`text-xl font-bold ${t.text}`}>Lumina Learn</span>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 max-w-xl w-full flex items-center gap-2">
        <input
          type="text"
          placeholder="Paste YouTube Link or Search ID..."
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          className={`w-full px-4 py-2 rounded-full border ${t.card} ${t.border} outline-none focus:ring-2 focus:ring-blue-500/20 text-sm transition-all`}
        />
        <button
          type="submit"
          className={`px-6 py-2 rounded-full text-white font-medium text-sm whitespace-nowrap transition-all shadow-sm ${t.primary}`}
        >
          Load Video
        </button>
      </form>

      <div className="flex items-center gap-3">
        <div className={`flex items-center gap-1 p-1 rounded-full ${t.card} border ${t.border}`}>
          {(['midnight', 'solar', 'evergreen'] as ThemeMode[]).map((m) => (
            <button
              key={m}
              onClick={() => setTheme(m)}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                theme === m ? t.primary + ' text-white scale-110' : 'text-slate-400 hover:text-slate-600'
              }`}
              title={`${m.charAt(0).toUpperCase() + m.slice(1)} Theme`}
            >
              {m === 'midnight' && <span className="text-xs">🌙</span>}
              {m === 'solar' && <span className="text-xs">☀️</span>}
              {m === 'evergreen' && <span className="text-xs">🌿</span>}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
