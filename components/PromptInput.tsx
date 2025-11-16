import React from 'react';
import { SparklesIcon, ClearIcon, LoadingSpinnerIcon } from './Icons';

interface PromptInputProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onSubmit: () => void;
  onClear: () => void;
  isLoading: boolean;
}

export const PromptInput: React.FC<PromptInputProps> = ({ value, onChange, onSubmit, onClear, isLoading }) => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      onSubmit();
    }
  };
  
  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg blur opacity-50 group-hover:opacity-75 transition duration-200"></div>
        <textarea
          value={value}
          onChange={onChange}
          onKeyDown={handleKeyDown}
          placeholder="Enter a simple prompt, e.g., 'a cat in space'"
          className="relative w-full bg-slate-900 text-slate-200 placeholder-slate-500 p-4 pr-12 rounded-lg resize-none focus:ring-2 focus:ring-indigo-500 focus:outline-none h-28 sm:h-32 transition-all"
          disabled={isLoading}
        />
        {value && !isLoading && (
            <button
                onClick={onClear}
                className="absolute top-3 right-3 text-slate-500 hover:text-slate-300 transition-colors"
                aria-label="Clear input"
            >
                <ClearIcon className="h-5 w-5" />
            </button>
        )}
      </div>
      <div className="mt-4 flex flex-col sm:flex-row items-center justify-end gap-4">
        <p className="text-xs text-slate-500 text-center sm:text-left mr-auto">
          Pro Tip: Use <kbd className="font-sans font-semibold rounded bg-slate-700 px-1.5 py-0.5">Cmd/Ctrl</kbd> + <kbd className="font-sans font-semibold rounded bg-slate-700 px-1.5 py-0.5">Enter</kbd> to submit.
        </p>
        <button
          onClick={onSubmit}
          disabled={isLoading || !value.trim()}
          className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 font-semibold text-white bg-indigo-600 rounded-md shadow-lg hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500 disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 active:scale-100"
        >
          {isLoading ? (
            <>
              <LoadingSpinnerIcon className="h-5 w-5 mr-2" />
              <span>Enhancing...</span>
            </>
          ) : (
            <>
              <SparklesIcon className="h-5 w-5 mr-2" />
              <span>Enhance Prompt</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};