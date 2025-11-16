import React, { useState, useCallback, useEffect } from 'react';
import { PromptInput } from './components/PromptInput';
import { PromptCard } from './components/PromptCard';
import { TemplateLibrary } from './components/TemplateLibrary';
import { SavedPrompts } from './components/SavedPrompts';
import { History, HistoryItem } from './components/History';
import { enhancePrompt } from './services/geminiService';
import { SparklesIcon, ExclamationTriangleIcon, ArrowRightIcon, CopyIcon, CheckIcon } from './components/Icons';

type ActiveTab = 'saved' | 'history';

const App: React.FC = () => {
  const [userInput, setUserInput] = useState<string>('');
  const [enhancedPrompts, setEnhancedPrompts] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [savedPrompts, setSavedPrompts] = useState<string[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [activeTab, setActiveTab] = useState<ActiveTab>('saved');
  const [isAllCopied, setIsAllCopied] = useState<boolean>(false);

  useEffect(() => {
    try {
      const storedPrompts = localStorage.getItem('savedPrompts');
      if (storedPrompts) {
        setSavedPrompts(JSON.parse(storedPrompts));
      }
      const sessionHistory = sessionStorage.getItem('promptHistory');
      if (sessionHistory) {
        setHistory(JSON.parse(sessionHistory));
      }
    } catch (error) {
      console.error("Failed to load from storage:", error);
    }
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!userInput.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setEnhancedPrompts([]);

    try {
      const result = await enhancePrompt(userInput);
      setEnhancedPrompts(result);
      setHistory(prevHistory => {
        const newHistoryItem = { original: userInput, enhanced: result, timestamp: new Date().toISOString() };
        const newHistory = [newHistoryItem, ...prevHistory];
        sessionStorage.setItem('promptHistory', JSON.stringify(newHistory));
        return newHistory;
      });
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Failed to enhance prompt. ${errorMessage}`);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [userInput, isLoading]);

  const handleClear = useCallback(() => {
    setUserInput('');
    setEnhancedPrompts([]);
    setError(null);
  }, []);

  const handleSelectTemplate = useCallback((prompt: string) => {
    setUserInput(prompt);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSavePrompt = useCallback((promptToSave: string) => {
    setSavedPrompts(prevPrompts => {
      if (prevPrompts.includes(promptToSave)) return prevPrompts;
      const newSavedPrompts = [...prevPrompts, promptToSave];
      localStorage.setItem('savedPrompts', JSON.stringify(newSavedPrompts));
      return newSavedPrompts;
    });
  }, []);

  const handleRemovePrompt = useCallback((promptToRemove: string) => {
    setSavedPrompts(prevPrompts => {
      const newSavedPrompts = prevPrompts.filter(p => p !== promptToRemove);
      localStorage.setItem('savedPrompts', JSON.stringify(newSavedPrompts));
      return newSavedPrompts;
    });
  }, []);

  const handleCopyAll = useCallback(() => {
    if (enhancedPrompts.length === 0) return;
    const allPromptsText = enhancedPrompts.join('\n\n---\n\n');
    navigator.clipboard.writeText(allPromptsText).then(() => {
      setIsAllCopied(true);
      setTimeout(() => setIsAllCopied(false), 2000);
    });
  }, [enhancedPrompts]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center text-center p-8 text-slate-400">
          <div className="w-10 h-10 border-4 border-t-transparent border-indigo-500 rounded-full animate-spin mb-4"></div>
          <p className="text-lg font-semibold">Enhancing your prompt...</p>
          <p className="text-sm">Our AI is working its magic. Please wait a moment.</p>
        </div>
      );
    }
    
    if (error) {
      return (
        <div className="m-4 p-4 bg-red-900/20 border border-red-500/50 rounded-lg text-red-300 flex items-center space-x-3 fade-in">
          <ExclamationTriangleIcon className="h-6 w-6 flex-shrink-0" />
          <div>
            <p className="font-bold">Error</p>
            <p className="text-sm">{error}</p>
          </div>
        </div>
      );
    }

    if (enhancedPrompts.length > 0) {
      return (
        <div className="p-4">
          <div className="flex justify-end mb-4">
            <button
              onClick={handleCopyAll}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md text-slate-300 bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              {isAllCopied ? (
                <>
                  <CheckIcon className="h-5 w-5 text-green-400" />
                  <span>Copied All</span>
                </>
              ) : (
                <>
                  <CopyIcon className="h-5 w-5" />
                  <span>Copy All</span>
                </>
              )}
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {enhancedPrompts.map((prompt, index) => (
              <PromptCard 
                key={index} 
                promptText={prompt}
                onSave={handleSavePrompt}
                isSaved={savedPrompts.includes(prompt)}
                delay={index * 100}
              />
            ))}
          </div>
        </div>
      );
    }

    return (
        <TemplateLibrary onSelectTemplate={handleSelectTemplate} />
    );
  };

  const showTabs = enhancedPrompts.length === 0 && !isLoading && !error;

  return (
    <div className="min-h-screen text-slate-200 font-sans">
       <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-slate-900 to-slate-950 -z-10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[50vh] bg-gradient-radial from-indigo-500/10 via-slate-950 to-slate-950 -z-10" />

      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <header className="text-center my-12 md:my-16">
          <div className="inline-flex items-center space-x-3 bg-slate-800 border border-slate-700 rounded-full px-4 py-2 mb-6">
            <SparklesIcon className="h-6 w-6 text-indigo-400" />
            <span className="font-semibold text-slate-300">AI Prompt Enhancer</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-slate-400">
            Craft the Perfect Prompt
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-400">
            Transform your simple ideas into detailed, powerful prompts for any generative AI. Get better results, faster.
          </p>
        </header>

        <div className="py-4">
            <PromptInput 
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onSubmit={handleSubmit}
              onClear={handleClear}
              isLoading={isLoading}
            />
        </div>

        <div className="mt-8">
          {renderContent()}
        </div>

        {showTabs && (
          <section className="mt-16">
            <div className="flex justify-center border-b border-slate-700 mb-8">
              <button onClick={() => setActiveTab('saved')} className={`px-4 py-2 text-sm font-medium transition-colors ${activeTab === 'saved' ? 'text-indigo-400 border-b-2 border-indigo-400' : 'text-slate-400 hover:text-white'}`}>
                Saved Prompts
              </button>
              <button onClick={() => setActiveTab('history')} className={`px-4 py-2 text-sm font-medium transition-colors ${activeTab === 'history' ? 'text-indigo-400 border-b-2 border-indigo-400' : 'text-slate-400 hover:text-white'}`}>
                History
              </button>
            </div>
            
            {activeTab === 'saved' ? (
              <SavedPrompts 
                prompts={savedPrompts}
                onUse={handleSelectTemplate}
                onRemove={handleRemovePrompt}
              />
            ) : (
              <History
                items={history}
                onUse={handleSelectTemplate}
              />
            )}
          </section>
        )}


        {enhancedPrompts.length === 0 && !isLoading && !error && (
            <section className="mt-16 fade-in">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-slate-200 to-slate-500">
                  See it in Action
                </h2>
                <p className="mt-2 text-slate-500">From a simple spark to a detailed masterpiece.</p>
              </div>
              <div className="relative max-w-4xl mx-auto p-6">
                <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent -translate-y-1/2" />
                <div className="hidden md:block absolute top-1/2 left-1/2 w-10 h-10 -translate-x-1/2 -translate-y-1/2 bg-slate-900 rounded-full flex items-center justify-center ring-1 ring-slate-700">
                  <ArrowRightIcon className="h-6 w-6 text-indigo-400" />
                </div>

                <div className="relative flex flex-col md:flex-row gap-8 items-stretch">
                  <div className="flex-1 bg-slate-900/70 border border-slate-700 rounded-xl p-6 backdrop-blur-sm text-center">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">Simple Idea</h3>
                    <div className="p-4 rounded-md h-full flex items-center justify-center">
                      <p className="text-slate-300 text-lg italic">"a cat in space"</p>
                    </div>
                  </div>

                  <div className="flex-shrink-0 flex items-center justify-center md:hidden">
                    <ArrowRightIcon className="h-8 w-8 text-indigo-500 transform rotate-90" />
                  </div>

                  <div className="flex-[2] bg-slate-900/70 border border-indigo-500/30 rounded-xl p-6 backdrop-blur-sm">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-indigo-400 mb-4">Enhanced Prompt</h3>
                    <div className="rounded-md">
                      <p className="text-slate-300 text-sm leading-relaxed">
                        <strong>Act as a sci-fi concept artist.</strong> Create a detailed visual description of a photorealistic, majestic Maine Coon cat wearing a sleek, form-fitting silver astronaut suit. The cat is floating serenely in the zero-gravity environment of a spaceship's observation deck. Through the large window, the swirling nebula of Orion is visible, casting a colorful glow on the cat's fur and the metallic surfaces of the ship.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
        )}
      </main>
    </div>
  );
};

export default App;
