
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import VideoPlayer from './components/VideoPlayer';
import Timer from './components/Timer';
import TodoList from './components/TodoList';
import AISearch from './components/AISearch';
import Notes from './components/Notes';
import QuoteDisplay from './components/QuoteDisplay';
import { ThemeMode } from './types';
import { THEMES } from './constants';

const App: React.FC = () => {
  const [theme, setTheme] = useState<ThemeMode>('midnight');
  const [videoUrl, setVideoUrl] = useState('');
  
  const t = THEMES[theme];

  // Robustly synchronize the HTML/Body background with the current theme to eliminate white lines/gaps
  useEffect(() => {
    const bgClass = t.bg.replace('bg-[', '').replace(']', '');
    // Apply directly to the body and html tags
    const color = bgClass.startsWith('#') ? bgClass : '';
    document.body.style.backgroundColor = color;
    document.documentElement.style.backgroundColor = color;
    document.body.className = `transition-colors duration-500 h-full ${t.bg}`;
    document.documentElement.className = `h-full ${t.bg}`;
  }, [theme, t.bg]);

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 overflow-x-hidden`}>
      <Navbar theme={theme} setTheme={setTheme} onLoadVideo={setVideoUrl} />
      
      <main className="flex-grow max-w-[1440px] mx-auto w-full p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Main Content Area: Video & Quote */}
        <div className="lg:col-span-8 space-y-6">
          <section className="w-full">
            <VideoPlayer url={videoUrl} theme={theme} />
          </section>
          
          <QuoteDisplay theme={theme} />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col h-full">
              <Notes theme={theme} />
            </div>
            <div className="flex flex-col h-full">
              <AISearch theme={theme} />
            </div>
          </div>
        </div>

        {/* Sidebar: Utilities */}
        <aside className="lg:col-span-4 space-y-6 flex flex-col">
          <Timer theme={theme} />
          <TodoList theme={theme} />
          
          {/* Smart Study Tips Card */}
          <div className={`p-6 rounded-2xl ${t.card} border ${t.border} overflow-hidden relative transition-colors shadow-sm`}>
            <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full ${t.primary} opacity-5 blur-2xl`}></div>
            <div className="flex items-center gap-2 mb-4">
              <span className={`p-1.5 rounded-lg ${t.primary} bg-opacity-10`}>
                <svg className={`w-5 h-5 ${t.text}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0012 18.75V19a2 2 0 11-4 0v-.25c0-.402-.15-.788-.421-1.072l-.548-.547z" />
                </svg>
              </span>
              <h3 className={`font-bold ${t.text}`}>Smart Study Tips</h3>
            </div>
            <ul className={`text-xs space-y-4 ${t.secondary} leading-relaxed`}>
              <li className="flex gap-3 items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></span>
                <span>The <strong>Focus Timer</strong> helps you cycle through deep work. 25 minutes of high intensity learning followed by 5 minutes of total mental rest is scientifically optimal.</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></span>
                <span>Use the <strong>Note Taking</strong> feature to capture active recalls while watching lectures. Exporting them daily helps create a permanent second brain.</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></span>
                <span>The <strong>AI Assistant</strong> isn't just for definitions. Use it to find context and examples to solidify new vocabulary.</span>
              </li>
            </ul>
          </div>
        </aside>
      </main>

      {/* Seamless Integrated Footer */}
      <footer className={`w-full py-12 mt-12 border-t ${t.border} ${t.bg} transition-colors duration-500`}>
        <div className="max-w-[1440px] mx-auto px-6 flex flex-col items-center gap-6">
          <div className="flex items-center gap-3">
             <div className={`w-8 h-8 rounded-lg ${t.primary} flex items-center justify-center text-white text-xs font-bold shadow-lg`}>LL</div>
             <span className={`text-lg font-bold tracking-tight ${t.text}`}>Lumina Learn</span>
          </div>
          <p className={`${t.secondary} text-sm font-medium text-center max-w-md`}>
            Empowering students with intelligent tools for better retention and focused study sessions.
            <br />
            <span className="mt-2 block opacity-60 italic">© {new Date().getFullYear()} • Crafted for the modern learner</span>
          </p>
          <div className="flex gap-8">
            <a href="#" className={`text-[11px] uppercase tracking-[0.2em] font-bold ${t.secondary} hover:${t.text} transition-colors`}>Privacy</a>
            <a href="#" className={`text-[11px] uppercase tracking-[0.2em] font-bold ${t.secondary} hover:${t.text} transition-colors`}>Terms</a>
            <a href="#" className={`text-[11px] uppercase tracking-[0.2em] font-bold ${t.secondary} hover:${t.text} transition-colors`}>Connect</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
