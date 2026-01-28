
import React, { useState, useEffect } from 'react';
import { INITIAL_QUOTES, THEMES } from '../constants';
import { ThemeMode, Quote } from '../types';

interface QuoteDisplayProps {
  theme: ThemeMode;
}

const QuoteDisplay: React.FC<QuoteDisplayProps> = ({ theme }) => {
  const [quote, setQuote] = useState<Quote>(INITIAL_QUOTES[0]);
  const t = THEMES[theme];

  useEffect(() => {
    const randomQuote = INITIAL_QUOTES[Math.floor(Math.random() * INITIAL_QUOTES.length)];
    setQuote(randomQuote);
  }, []);

  return (
    <div className={`relative p-10 rounded-3xl ${t.card} border ${t.border} overflow-hidden group transition-all`}>
      <div className={`absolute top-0 left-0 w-2 h-full ${t.primary} opacity-20`}></div>
      <div className="absolute top-6 right-8 text-6xl opacity-10 select-none">“</div>
      
      <div className="relative z-10 max-w-2xl">
        <p className={`text-2xl md:text-3xl font-light italic leading-snug mb-6 ${t.text}`}>
          {quote.text}
        </p>
        <div className="flex items-center gap-3">
          <div className={`w-10 h-0.5 ${t.primary} opacity-40`}></div>
          <p className={`text-sm font-bold tracking-widest uppercase opacity-60 ${t.text}`}>
            {quote.author}
          </p>
        </div>
      </div>
    </div>
  );
};

export default QuoteDisplay;
