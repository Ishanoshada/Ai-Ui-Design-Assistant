import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Controls } from './components/Controls';
import { Display } from './components/Display';
import { generateUIDesign } from './services/geminiService';
import type { Theme, UIDesignRequest, UIDesignIdea } from './types';
import { Footer } from './components/Footer';
import { COMPONENT_TYPES, DESIGN_STYLES } from './constants';
import { ImageModal } from './components/ImageModal';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('dark');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [designIdea, setDesignIdea] = useState<UIDesignIdea | null>(null);
  const [componentTypes, setComponentTypes] = useState<string[]>(COMPONENT_TYPES);
  const [designStyles, setDesignStyles] = useState<string[]>(DESIGN_STYLES);
  const [lastRequest, setLastRequest] = useState<UIDesignRequest | null>(null);
  const [modalImageUrl, setModalImageUrl] = useState<string | null>(null);

  // State for handling suggested pages individually
  const [suggestedPageLoading, setSuggestedPageLoading] = useState<Record<string, boolean>>({});
  const [generatedSuggestions, setGeneratedSuggestions] = useState<Record<string, UIDesignIdea>>({});

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Check for shared link on initial load
  useEffect(() => {
    const hash = window.location.hash;
    if (hash.startsWith('#share=')) {
      try {
        const encodedData = hash.substring(7); // Remove #share=
        const jsonString = atob(encodedData);
        const sharedIdea: UIDesignIdea = JSON.parse(jsonString);
        setDesignIdea(sharedIdea);
      } catch (e) {
        console.error("Failed to parse shared design link:", e);
        setError("The shared design link is invalid or corrupted.");
      } finally {
        // Clean up the URL
        window.history.replaceState(null, '', window.location.pathname);
      }
    }
  }, []);

  const handleGenerate = useCallback(async (request: UIDesignRequest) => {
    setIsLoading(true);
    setError(null);
    setDesignIdea(null);
    setSuggestedPageLoading({}); // Reset suggestions
    setGeneratedSuggestions({}); // Reset suggestions
    
    // Add new user-entered values to the lists for the current session
    if (request.componentType && !componentTypes.includes(request.componentType)) {
      setComponentTypes(prev => [request.componentType, ...prev]);
    }
    if (request.designStyle && !designStyles.includes(request.designStyle)) {
      setDesignStyles(prev => [request.designStyle, ...prev]);
    }

    try {
      const result = await generateUIDesign(request);
      setDesignIdea(result);
      setLastRequest(request);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [componentTypes, designStyles]);

  const handleGenerateSuggestedPage = useCallback(async (componentType: string) => {
    if (!lastRequest) {
      setError("Cannot generate a suggested page without a previous context. Please generate a design first.");
      return;
    }
    const newRequest: UIDesignRequest = { ...lastRequest, componentType, isSuggestion: true };
    
    setSuggestedPageLoading(prev => ({...prev, [componentType]: true}));
    
    try {
        const result = await generateUIDesign(newRequest);
        setGeneratedSuggestions(prev => ({ ...prev, [componentType]: result }));
    } catch (err) {
        // Log error for specific suggestion, could be displayed in UI later
        console.error(`Failed to generate suggestion '${componentType}':`, err);
    } finally {
        setSuggestedPageLoading(prev => ({...prev, [componentType]: false}));
    }
  }, [lastRequest]);


  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans transition-colors duration-300">
      <Header theme={theme} setTheme={setTheme} />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 lg:col-span-4 xl:col-span-3">
            <Controls 
              onGenerate={handleGenerate} 
              isLoading={isLoading}
              componentTypes={componentTypes}
              designStyles={designStyles} 
            />
          </div>
          <div className="md:col-span-7 lg:col-span-8 xl:col-span-9">
            <Display 
              isLoading={isLoading} 
              error={error} 
              designIdea={designIdea}
              onGenerateSuggestedPage={handleGenerateSuggestedPage}
              suggestedPageLoading={suggestedPageLoading}
              generatedSuggestions={generatedSuggestions}
              onImageClick={setModalImageUrl}
            />
          </div>
        </div>
      </main>
      <Footer />
      {modalImageUrl && <ImageModal imageUrl={modalImageUrl} onClose={() => setModalImageUrl(null)} />}
    </div>
  );
};

export default App;