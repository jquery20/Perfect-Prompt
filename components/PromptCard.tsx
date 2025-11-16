import React, { useState, useCallback, useRef } from 'react';
import { CopyIcon, CheckIcon, BookmarkIcon } from './Icons';

interface PromptCardProps {
  promptText: string;
  onSave: (prompt: string) => void;
  isSaved: boolean;
  delay?: number;
}

export const PromptCard: React.FC<PromptCardProps> = ({ promptText, onSave, isSaved, delay = 0 }) => {
  const [isCopied, setIsCopied] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(promptText).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  }, [promptText]);

  const handleSave = () => {
    onSave(promptText);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      cardRef.current.style.setProperty('--mouse-x', `${x}px`);
      cardRef.current.style.setProperty('--mouse-y', `${y}px`);
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="glow-card rounded-lg p-5 flex flex-col justify-between shadow-lg fade-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <p className="text-slate-300 text-base mb-6 leading-relaxed">{promptText}</p>
      <div className="flex justify-end items-center space-x-2 border-t border-slate-700/50 pt-3 -mx-5 px-5">
        <button
          onClick={handleSave}
          disabled={isSaved}
          className="group relative inline-flex items-center justify-center p-2 text-sm font-medium rounded-full text-slate-300 bg-slate-800 hover:bg-slate-700 disabled:bg-slate-800/50 disabled:text-slate-500 disabled:cursor-not-allowed transition-all"
          aria-label={isSaved ? 'Prompt is saved' : 'Save prompt'}
        >
          <BookmarkIcon className={`h-5 w-5 transition-colors ${isSaved ? 'text-indigo-400 fill-current' : ''}`} />
          <span className="absolute bottom-full mb-2 w-max bg-slate-900 text-xs text-slate-300 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity delay-500 pointer-events-none">
            {isSaved ? 'Saved' : 'Save'}
          </span>
        </button>
        <button
          onClick={handleCopy}
          className="group relative inline-flex items-center justify-center p-2 text-sm font-medium rounded-full text-slate-300 bg-slate-800 hover:bg-slate-700 transition-all"
          aria-label={isCopied ? 'Prompt copied' : 'Copy prompt'}
        >
          {isCopied ? <CheckIcon className="h-5 w-5 text-green-400" /> : <CopyIcon className="h-5 w-5" />}
          <span className="absolute bottom-full mb-2 w-max bg-slate-900 text-xs text-slate-300 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity delay-500 pointer-events-none">
            {isCopied ? 'Copied!' : 'Copy'}
          </span>
        </button>
      </div>
    </div>
  );
};
