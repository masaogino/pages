
import React from 'react';
import { ReflectionEntry } from '../types';
import { PROMPTS } from '../constants';

interface HistoryItemProps {
  entry: ReflectionEntry;
}

export const HistoryItem: React.FC<HistoryItemProps> = ({ entry }) => {
  const prompt = PROMPTS.find(p => p.id === entry.promptId);
  if (!prompt) return null;

  const fullText = prompt.parts.reduce((acc, part, i) => {
    return acc + part + (entry.inputs[i] || "");
  }, "");

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 mb-4 transition-all hover:shadow-md">
      <div className="flex justify-between items-center mb-4">
        <span className="text-xs font-bold text-orange-400 uppercase tracking-widest">{entry.date}</span>
      </div>
      <p className="text-slate-800 serif leading-relaxed mb-4 italic text-lg">
        {fullText}
      </p>
      <div className="bg-orange-50/50 rounded-lg p-4 border-l-4 border-orange-200">
        <p className="text-sm text-slate-600 leading-relaxed font-medium whitespace-pre-wrap">
          {entry.feedback}
        </p>
      </div>
    </div>
  );
};
