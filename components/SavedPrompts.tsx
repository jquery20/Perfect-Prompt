import React from 'react';
import { TrashIcon, PlusIcon, BookmarkIcon } from './Icons';

interface SavedPromptsProps {
  prompts: string[];
  onUse: (prompt: string) => void;
  onRemove: (prompt: string) => void;
}

export const SavedPrompts: React.FC<SavedPromptsProps> = ({ prompts, onUse, onRemove }) => {
  if (prompts.length === 0) {
    return (
      <div className="text-center p-8 border-2 border-dashed border-slate-700 rounded-lg fade-in">
        <BookmarkIcon className="mx-auto h-12 w-12 text-slate-600 mb-4" />
        <h3 className="text-lg font-medium text-slate-400">No Saved Prompts Yet</h3>
        <p className="mt-1 text-sm text-slate-500">
          Click the bookmark icon on any enhanced prompt to save it here for later.
        </p>
      </div>
    );
  }

  return (
    <section className="fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {prompts.map((prompt, index) => (
          <div key={index} className="bg-slate-900/70 border border-slate-700 rounded-lg p-4 flex flex-col justify-between backdrop-blur-sm">
            <p className="text-slate-300 text-sm mb-4 line-clamp-4">{prompt}</p>
            <div className="flex items-center justify-end space-x-2">
              <button
                onClick={() => onRemove(prompt)}
                className="inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-md text-slate-400 bg-slate-800 hover:bg-slate-700 hover:text-red-400 transition-colors"
                aria-label="Remove prompt"
              >
                <TrashIcon className="h-4 w-4 mr-1.5" />
                <span>Remove</span>
              </button>
              <button
                onClick={() => onUse(prompt)}
                className="inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-500 transition-colors"
                aria-label="Use this prompt"
              >
                <PlusIcon className="h-4 w-4 mr-1.5" />
                <span>Use Prompt</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
