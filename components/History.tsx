import React from 'react';
import { PlusIcon, HistoryIcon } from './Icons';

export interface HistoryItem {
  original: string;
  enhanced: string[];
  timestamp: string;
}

interface HistoryProps {
  items: HistoryItem[];
  onUse: (prompt: string) => void;
}

export const History: React.FC<HistoryProps> = ({ items, onUse }) => {
  if (items.length === 0) {
    return (
      <div className="text-center p-8 border-2 border-dashed border-slate-700 rounded-lg fade-in">
        <HistoryIcon className="mx-auto h-12 w-12 text-slate-600 mb-4" />
        <h3 className="text-lg font-medium text-slate-400">No History Yet</h3>
        <p className="mt-1 text-sm text-slate-500">
          Your generated prompts for this session will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 fade-in">
      {items.map((item, index) => (
        <div key={index} className="bg-slate-900/70 border border-slate-700 rounded-lg p-4 backdrop-blur-sm">
          <div className="flex justify-between items-center mb-3 pb-3 border-b border-slate-700/50">
            <div>
              <p className="text-xs text-slate-500">Original Prompt:</p>
              <p className="font-semibold text-slate-300 italic">"{item.original}"</p>
            </div>
            <button
                onClick={() => onUse(item.original)}
                className="inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-500 transition-colors flex-shrink-0"
                aria-label="Use this original prompt"
              >
                <PlusIcon className="h-4 w-4 mr-1.5" />
                <span>Use Again</span>
              </button>
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-2">Enhanced Prompts ({item.enhanced.length} results):</p>
            <ul className="space-y-2">
              {item.enhanced.map((prompt, pIndex) => (
                <li key={pIndex} className="text-slate-400 text-sm p-2 bg-slate-800/50 rounded-md">
                    {prompt}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};
