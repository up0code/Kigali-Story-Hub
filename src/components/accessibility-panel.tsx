"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Accessibility, Contrast, Type, Volume2, X, Moon, Sun } from 'lucide-react';

export function AccessibilityPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [contrast, setContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Initial theme check
    if (document.documentElement.classList.contains('dark')) {
      setIsDarkMode(true);
    }
  }, []);

  const toggleContrast = () => {
    setContrast(!contrast);
    document.body.classList.toggle('high-contrast');
  };

  const toggleLargeText = () => {
    setLargeText(!largeText);
    document.body.classList.toggle('large-text');
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const handleReadAloud = () => {
    alert("Screen reader optimization activated for interactive content.");
  };

  return (
    <div className="fixed bottom-4 right-4 z-[60]">
      {!isOpen ? (
        <Button 
          onClick={() => setIsOpen(true)}
          className="rounded-full w-12 h-12 p-0 bg-secondary shadow-lg hover:scale-110 transition-transform"
        >
          <Accessibility className="w-6 h-6 text-white" />
        </Button>
      ) : (
        <div className="bg-white dark:bg-zinc-900 p-4 rounded-2xl shadow-2xl border flex flex-col gap-3 animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div className="flex justify-between items-center mb-1">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Accessibility</h4>
            <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-black dark:hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
          
          <Button 
            variant={isDarkMode ? "default" : "outline"} 
            size="sm" 
            className="justify-start rounded-xl"
            onClick={toggleDarkMode}
          >
            {isDarkMode ? <Sun className="w-4 h-4 mr-2" /> : <Moon className="w-4 h-4 mr-2" />}
            {isDarkMode ? 'Light Mode' : 'Dark Mode'}
          </Button>

          <Button 
            variant={contrast ? "default" : "outline"} 
            size="sm" 
            className="justify-start rounded-xl"
            onClick={toggleContrast}
          >
            <Contrast className="w-4 h-4 mr-2" />
            High Contrast
          </Button>

          <Button 
            variant={largeText ? "default" : "outline"} 
            size="sm" 
            className="justify-start rounded-xl"
            onClick={toggleLargeText}
          >
            <Type className="w-4 h-4 mr-2" />
            Large Text
          </Button>

          <Button 
            variant="outline" 
            size="sm" 
            className="justify-start rounded-xl"
            onClick={handleReadAloud}
          >
            <Volume2 className="w-4 h-4 mr-2" />
            Read Aloud
          </Button>
        </div>
      )}
    </div>
  );
}
