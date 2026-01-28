
import { Quote, ThemeMode } from './types';

export const THEMES: Record<ThemeMode, { bg: string; card: string; text: string; primary: string; secondary: string; border: string }> = {
  midnight: {
    bg: 'bg-[#0f172a]',
    card: 'bg-[#1e293b]',
    text: 'text-slate-200',
    primary: 'bg-blue-600 hover:bg-blue-700',
    secondary: 'text-slate-400',
    border: 'border-slate-700/50'
  },
  solar: {
    bg: 'bg-[#fffdf2]',
    card: 'bg-white',
    text: 'text-slate-800',
    primary: 'bg-orange-500 hover:bg-orange-600',
    secondary: 'text-slate-500',
    border: 'border-slate-200'
  },
  evergreen: {
    bg: 'bg-[#f0f4f0]',
    card: 'bg-white',
    text: 'text-[#1a2e1a]',
    primary: 'bg-emerald-600 hover:bg-emerald-700',
    secondary: 'text-slate-600',
    border: 'border-emerald-100'
  }
};

export const INITIAL_QUOTES: Quote[] = [
  { text: "The capacity to learn is a gift; the ability to learn is a skill; the willingness to learn is a choice.", author: "Brian Herbert" },
  { text: "Live as if you were to die tomorrow. Learn as if you were to live forever.", author: "Mahatma Gandhi" },
  { text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" },
  { text: "Do not wait; the time will never be 'just right.' Start where you stand.", author: "George Norvell" },
  { text: "Focus on being productive instead of busy.", author: "Tim Ferriss" },
  { text: "The expert in anything was once a beginner.", author: "Helen Hayes" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" }
];
