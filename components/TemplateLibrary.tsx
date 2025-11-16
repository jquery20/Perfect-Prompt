import React, { useState } from 'react';
import { promptTemplates, TemplateCategory } from '../data/promptTemplates';
import { SparklesIcon } from './Icons';

interface TemplateLibraryProps {
  onSelectTemplate: (prompt: string) => void;
}

export const TemplateLibrary: React.FC<TemplateLibraryProps> = ({ onSelectTemplate }) => {
  const [selectedCategory, setSelectedCategory] = useState<TemplateCategory | null>(promptTemplates[0]);

  return (
    <div className="text-center p-4 sm:p-6 lg:p-10 text-slate-500 fade-in">
      <SparklesIcon className="mx-auto h-12 w-12 text-slate-600 mb-4" />
      <h3 className="text-lg font-medium text-slate-400">Ready to Supercharge Your Prompts?</h3>
      <p className="mt-1 text-sm">Enter a topic above, or start with one of our curated templates:</p>
      
      <div className="mt-8 max-w-4xl mx-auto">
        <div className="flex justify-center flex-wrap gap-2 sm:gap-4 border-b border-slate-700/50 pb-4 mb-6">
          {promptTemplates.map((category) => (
            <button
              key={category.name}
              onClick={() => setSelectedCategory(category)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500 ${
                selectedCategory?.name === category.name
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <category.icon className="h-5 w-5" />
              <span>{category.name}</span>
            </button>
          ))}
        </div>
        
        {selectedCategory && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
            {selectedCategory.templates.map((template, index) => (
              <button
                key={template.title}
                onClick={() => onSelectTemplate(template.prompt)}
                className="group relative p-5 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-indigo-500/50 text-left transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500 hover:-translate-y-1 fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start justify-between">
                    <h4 className="font-bold text-slate-100 group-hover:text-indigo-400 transition-colors pr-4">{template.title}</h4>
                    <selectedCategory.icon className="h-6 w-6 text-slate-600 group-hover:text-indigo-500 transition-colors flex-shrink-0" />
                </div>
                <p className="text-sm text-slate-400 mt-2">{template.description}</p>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};