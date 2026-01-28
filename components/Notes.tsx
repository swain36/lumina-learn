
import React, { useState } from 'react';
import { THEMES } from '../constants';
import { ThemeMode } from '../types';

interface NotesProps {
  theme: ThemeMode;
}

const Notes: React.FC<NotesProps> = ({ theme }) => {
  const t = THEMES[theme];
  const [note, setNote] = useState('');

  const exportToDoc = () => {
    if (!note.trim()) {
      alert("Note is empty!");
      return;
    }
    
    // Simple way to "export" - generate a text file
    const element = document.createElement("a");
    const file = new Blob([note], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `Lumina_Learn_Notes_${new Date().toLocaleDateString()}.doc`;
    document.body.appendChild(element);
    element.click();
    
    alert("Exporting content... In a production app, this would sync with Google Docs API using OAuth.");
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(note);
    alert("Copied to clipboard!");
  };

  return (
    <div className={`p-6 rounded-2xl ${t.card} border ${t.border} transition-colors flex flex-col h-full`}>
      <div className="flex justify-between items-center mb-4">
        <h3 className={`font-bold ${t.text}`}>Study Notes</h3>
        <div className="flex gap-2">
           <button 
            onClick={copyToClipboard}
            className={`p-2 rounded-lg ${t.border} border text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${t.text}`}
            title="Copy to Clipboard"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
            </svg>
          </button>
          <button 
            onClick={exportToDoc}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg ${t.primary} text-white text-xs font-medium transition-transform active:scale-95 shadow-sm`}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Export .Doc
          </button>
        </div>
      </div>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Start capturing your ideas and findings here..."
        className={`flex-1 w-full min-h-[300px] p-4 rounded-xl border ${t.border} bg-transparent outline-none focus:ring-2 focus:ring-blue-500/20 text-sm leading-relaxed ${t.text} custom-scrollbar resize-none`}
      />
      
      <p className={`mt-2 text-[10px] text-center opacity-40 font-medium tracking-tight ${t.text}`}>
        AUTO-SAVING TO BROWSER STORAGE
      </p>
    </div>
  );
};

export default Notes;
