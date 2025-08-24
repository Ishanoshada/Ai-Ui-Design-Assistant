import React, { useState, useEffect, useRef } from 'react';
import html2canvas from 'html2canvas';
import type { UIDesignIdea } from '../types';
import { Icon } from './Icon';
import { LoadingSpinner } from './LoadingSpinner';

interface DisplayProps {
  isLoading: boolean;
  error: string | null;
  designIdea: UIDesignIdea | null;
  onGenerateSuggestedPage: (componentType: string) => void;
  suggestedPageLoading: Record<string, boolean>;
  generatedSuggestions: Record<string, UIDesignIdea>;
  onImageClick: (url: string) => void;
}

const InitialState: React.FC = () => (
    <div className="text-center p-8">
        <div className="mx-auto bg-gray-200 dark:bg-gray-700 rounded-full p-4 w-fit mb-4">
             <Icon name="palette" className="w-12 h-12 text-gray-500 dark:text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Let's Create a UI</h3>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
            Select your desired component and style, then click "Generate Idea" to see the magic happen.
        </p>
    </div>
);


const ErrorState: React.FC<{ message: string }> = ({ message }) => (
    <div className="text-center p-8 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
         <div className="mx-auto bg-red-100 dark:bg-red-900/30 rounded-full p-3 w-fit mb-4">
             <Icon name="error" className="w-8 h-8 text-red-600 dark:text-red-400" />
        </div>
        <h3 className="text-xl font-semibold text-red-800 dark:text-red-300">An Error Occurred</h3>
        <p className="mt-2 text-red-600 dark:text-red-400 break-words">{message}</p>
    </div>
);

const PhoneMockup: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="relative mx-auto border-gray-800 dark:border-gray-600 bg-gray-800 dark:bg-gray-600 border-[10px] rounded-[2.5rem] h-[550px] w-full shadow-2xl">
        <div className="h-[25px] w-[100px] bg-gray-800 dark:bg-gray-600 top-0 rounded-b-xl left-1/2 -translate-x-1/2 absolute"></div>
        <div className="h-[35px] w-[5px] bg-gray-800 dark:bg-gray-600 absolute -left-[12px] top-[70px] rounded-l-lg"></div>
        <div className="h-[35px] w-[5px] bg-gray-800 dark:bg-gray-600 absolute -left-[12px] top-[120px] rounded-l-lg"></div>
        <div className="h-[50px] w-[5px] bg-gray-800 dark:bg-gray-600 absolute -right-[12px] top-[100px] rounded-r-lg"></div>
        <div className="rounded-[2rem] overflow-hidden w-full h-full bg-gray-100 dark:bg-gray-900 flex justify-center items-center">
            {children}
        </div>
    </div>
);

const WebMockup: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="w-full aspect-video rounded-lg shadow-2xl bg-gray-800 dark:bg-gray-600 p-2">
        <div className="flex items-center gap-1.5 mb-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="rounded-md overflow-hidden w-full h-full bg-gray-100 dark:bg-gray-900 flex justify-center items-center">
            {children}
        </div>
    </div>
);

const MockupContent: React.FC<Pick<DisplayProps, 'isLoading' | 'error' | 'designIdea' | 'onImageClick'>> = ({ isLoading, error, designIdea, onImageClick }) => {
    if (isLoading) return <LoadingSpinner />;
    if (error) return <div className="p-4"><ErrorState message={error} /></div>;
    if (designIdea?.imageUrl) {
        return <img src={designIdea.imageUrl} alt="Generated UI" className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity" onClick={() => onImageClick(designIdea.imageUrl)} />;
    }
    return <InitialState />;
};

const FormattedContent: React.FC<{ text: string }> = ({ text }) => {
    const lines = text.split('\n').filter(line => line.trim() !== '');

    const getMethodColor = (method: string) => {
        switch (method.toUpperCase()) {
            case 'GET': return 'text-green-500 dark:text-green-400';
            case 'POST': return 'text-blue-500 dark:text-blue-400';
            case 'PUT': return 'text-yellow-500 dark:text-yellow-400';
            case 'PATCH': return 'text-orange-500 dark:text-orange-400';
            case 'DELETE': return 'text-red-500 dark:text-red-400';
            default: return 'text-gray-500 dark:text-gray-400';
        }
    };
    
    return (
        <div className="space-y-2 font-mono text-sm">
            {lines.map((line, index) => {
                // API Route parsing: GET /path - description
                const apiMatch = line.match(/^(\w+)\s+([^\s]+)\s*-\s*(.*)$/);
                if (apiMatch) {
                    const [, method, path, description] = apiMatch;
                    return (
                        <div key={index}>
                            <span className={`font-bold w-16 inline-block ${getMethodColor(method)}`}>{method}</span>
                            <span className="font-medium text-gray-800 dark:text-gray-300">{path}</span>
                            {description && <span className="text-gray-500 dark:text-gray-400"> - {description}</span>}
                        </div>
                    );
                }

                // DB Model parsing: table_name(col1, col2)
                const dbMatch = line.match(/^(\w+)\((.*)\)$/);
                if (dbMatch) {
                    const [, tableName, columns] = dbMatch;
                    return (
                        <div key={index}>
                            <span className="font-bold text-indigo-500 dark:text-indigo-400">{tableName}</span>
                            <span className="text-gray-600 dark:text-gray-400">({columns})</span>
                        </div>
                    );
                }

                // Notes parsing (simple list)
                if (line.trim().startsWith('-') || line.trim().startsWith('*')) {
                     return (
                        <div key={index} className="flex items-start">
                            <span className="mr-2 mt-1 text-gray-500 dark:text-gray-400 flex-shrink-0">•</span>
                            <span className="text-gray-700 dark:text-gray-300">{line.substring(line.indexOf(line.trim().charAt(0)) + 1).trim()}</span>
                        </div>
                     )
                }
                
                // Fallback for any other line
                return <div key={index} className="text-gray-700 dark:text-gray-300">{line}</div>;
            })}
        </div>
    );
};


const BackendInfoSection: React.FC<{ title: string; content?: string; isLoading?: boolean }> = ({ title, content, isLoading }) => {
    if (isLoading) {
        return (
            <div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">{title}</h4>
                <div className="space-y-2 animate-pulse bg-gray-100 dark:bg-gray-900/50 p-4 rounded-lg h-24">
                    <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-5/6"></div>
                    <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
                </div>
            </div>
        );
    }

    return (
        <div>
            <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">{title}</h4>
            <div className="bg-gray-100 dark:bg-gray-900/50 p-4 rounded-lg overflow-x-auto">
                {content ? <FormattedContent text={content} /> : <p className="text-sm text-gray-500 dark:text-gray-400">No content available.</p>}
            </div>
        </div>
    );
};

const SuggestedDesign: React.FC<{ idea: UIDesignIdea, onImageClick: (url: string) => void }> = ({ idea, onImageClick }) => {
    const handleDownload = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent modal from opening
        if (!idea?.imageUrl) return;
        const link = document.createElement('a');
        link.href = idea.imageUrl;
        link.download = `ai-ui-suggestion.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      };

    return (
        <div className="mt-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
                <div className="sm:col-span-1 relative group">
                    <img 
                      src={idea.imageUrl} 
                      alt={`Generated UI for ${idea.platform}`} 
                      className="rounded-md w-full h-auto object-cover shadow-md aspect-[9/16] sm:aspect-auto cursor-pointer" 
                      onClick={() => onImageClick(idea.imageUrl)}
                    />
                     <button 
                        onClick={handleDownload}
                        className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-full hover:bg-black/70 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                        title="Download Image"
                    >
                        <Icon name="download" className="w-4 h-4" />
                    </button>
                </div>
                <div className="sm:col-span-2">
                    <h5 className="font-bold text-gray-800 dark:text-gray-200 mb-2">Design Details</h5>
                    <p className="text-sm text-gray-600 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">{idea.description}</p>
                </div>
            </div>
        </div>
    );
};


export const Display: React.FC<DisplayProps> = ({ isLoading, error, designIdea, onGenerateSuggestedPage, suggestedPageLoading, generatedSuggestions, onImageClick }) => {
  const platform = designIdea?.platform || 'App';
  const [activeTab, setActiveTab] = useState<'design' | 'backend' | 'accessibility'>('design');
  const [prevIsLoading, setPrevIsLoading] = useState(isLoading);
  const displayRef = useRef<HTMLDivElement>(null);
  const [shareText, setShareText] = useState('Share');

  useEffect(() => {
    // If we just finished loading and have a successful result, reset to the design tab.
    if (prevIsLoading && !isLoading && designIdea) {
        setActiveTab('design');
    }
    setPrevIsLoading(isLoading);
  }, [isLoading, prevIsLoading, designIdea]);
  
  const handleDownloadImage = () => {
    if (!designIdea?.imageUrl) return;
    const link = document.createElement('a');
    link.href = designIdea.imageUrl;
    link.download = 'ai-ui-design.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleScreenshot = () => {
    if (!displayRef.current) return;
    html2canvas(displayRef.current, {
        useCORS: true,
        backgroundColor: document.documentElement.classList.contains('dark') ? '#111827' : '#ffffff', // gray-900 or white
        scale: 2, // for higher resolution
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = 'ai-ui-design-screenshot.png';
        link.href = canvas.toDataURL('image/png');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
  };

  const handleShare = () => {
    if (!designIdea) return;
    try {
        const jsonString = JSON.stringify(designIdea);
        const encodedData = btoa(jsonString);
        const url = `${window.location.origin}${window.location.pathname}#share=${encodedData}`;
        navigator.clipboard.writeText(url);
        setShareText('Copied!');
        setTimeout(() => setShareText('Share'), 2000);
    } catch (e) {
        console.error("Failed to create share link:", e);
        setShareText('Error!');
        setTimeout(() => setShareText('Share'), 2000);
    }
  };
  
  const handleExportText = () => {
    if (!designIdea) return;
    const content = `
UI Design Idea Export
=======================

PLATFORM:
${designIdea.platform}

---

DESIGN BREAKDOWN:
${designIdea.description}

---

ACCESSIBILITY REPORT:
${designIdea.accessibilityNotes}

---

BACKEND INFO
============

DATABASE MODEL:
${designIdea.databaseModel}

---

API ROUTES:
${designIdea.apiRoutes}

---

BACKEND NOTES:
${designIdea.backendNotes}

---

PAGE SUGGESTIONS:
${designIdea.pageSuggestions?.join('\n')}
`.trim();
    
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ai-ui-design-info.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const tabBaseClasses = "flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500 dark:focus-visible:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed";
  const tabActiveClasses = "bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300";
  const tabInactiveClasses = "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700/50";
  const actionButtonClasses = "flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700/50 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500 dark:focus-visible:ring-offset-gray-800";


  return (
    <div className="w-full flex justify-center items-start">
      <div ref={displayRef} className="w-full max-w-4xl bg-white dark:bg-gray-800/50 p-4 sm:p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
        <div className={`flex gap-8 items-start ${platform === 'App' ? 'flex-col lg:flex-row' : 'flex-col'}`}>
            {/* Mockup */}
            <div className={`flex-shrink-0 mx-auto ${platform === 'App' ? 'w-full max-w-xs sm:max-w-sm lg:w-[350px] lg:max-w-none' : 'w-full'}`}>
                {platform === 'App' ? (
                    <PhoneMockup>
                        <MockupContent isLoading={isLoading} error={error} designIdea={designIdea} onImageClick={onImageClick} />
                    </PhoneMockup>
                ) : (
                    <WebMockup>
                        <MockupContent isLoading={isLoading} error={error} designIdea={designIdea} onImageClick={onImageClick} />
                    </WebMockup>
                )}
            </div>

            {/* Description & Backend Info */}
            <div className="flex-grow pt-4 lg:pt-0 w-full">
                {/* Header with Tabs and Actions */}
                <div className="flex flex-wrap gap-y-2 justify-between items-center border-b border-gray-200 dark:border-gray-700 pb-3 mb-4">
                    {/* Tab Navigation */}
                    <div className="flex items-center gap-2">
                        <button 
                            onClick={() => setActiveTab('design')}
                            className={`${tabBaseClasses} ${activeTab === 'design' ? tabActiveClasses : tabInactiveClasses}`}
                            aria-selected={activeTab === 'design'}
                            role="tab"
                        >
                            <Icon name="palette" className="w-5 h-5" />
                            Design
                        </button>
                        <button 
                            onClick={() => setActiveTab('accessibility')}
                            className={`${tabBaseClasses} ${activeTab === 'accessibility' ? tabActiveClasses : tabInactiveClasses}`}
                            aria-selected={activeTab === 'accessibility'}
                            role="tab"
                            disabled={!designIdea && !isLoading}
                        >
                            <Icon name="accessibility" className="w-5 h-5" />
                            Accessibility
                        </button>
                        <button 
                            onClick={() => setActiveTab('backend')}
                            className={`${tabBaseClasses} ${activeTab === 'backend' ? tabActiveClasses : tabInactiveClasses}`}
                            aria-selected={activeTab === 'backend'}
                            role="tab"
                            disabled={!designIdea && !isLoading}
                        >
                            <Icon name="server" className="w-5 h-5" />
                            Backend
                        </button>
                    </div>
                     {/* Action Buttons */}
                    <div className="flex items-center gap-2">
                        {designIdea && !isLoading && !error && (
                            <>
                                <button onClick={handleShare} className={actionButtonClasses} title="Copy shareable link">
                                    <Icon name="share" className="w-4 h-4" />
                                    {shareText}
                                </button>
                                <button onClick={handleScreenshot} className={actionButtonClasses} title="Capture full screenshot">
                                    <Icon name="camera" className="w-4 h-4" />
                                    Screenshot
                                </button>
                                <button onClick={handleDownloadImage} className={actionButtonClasses} title="Download Image">
                                    <Icon name="download" className="w-4 h-4" />
                                    Image
                                </button>
                                <button onClick={handleExportText} className={actionButtonClasses} title="Export all info as a text file">
                                    <Icon name="document-text" className="w-4 h-4" />
                                    Export
                                </button>
                            </>
                        )}
                    </div>
                </div>

                {/* Tab Content */}
                 <div role="tabpanel">
                    {activeTab === 'design' && (
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Design Breakdown</h3>
                            {isLoading && (
                                <div className="space-y-3 animate-pulse">
                                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
                                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
                                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
                                </div>
                            )}
                            {!isLoading && !error && designIdea?.description && (
                                <p className="text-gray-600 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">{designIdea.description}</p>
                            )}
                             {!isLoading && (error || !designIdea) && (
                                <p className="text-gray-500 dark:text-gray-400">The detailed description of the generated UI will appear here.</p>
                            )}

                             {designIdea && !isLoading && designIdea.pageSuggestions && designIdea.pageSuggestions.length > 0 && (
                                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Suggested Pages</h4>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {designIdea.pageSuggestions.map((suggestion) => {
                                            const isLoadingSuggestion = suggestedPageLoading[suggestion];
                                            const generatedSuggestion = generatedSuggestions[suggestion];
                                            return (
                                                <div key={suggestion}>
                                                    <button 
                                                        onClick={() => onGenerateSuggestedPage(suggestion)}
                                                        disabled={isLoading || isLoadingSuggestion}
                                                        className="w-full flex justify-between items-center text-left gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700/50 text-primary-800 dark:text-primary-200 font-semibold rounded-lg shadow-sm hover:bg-primary-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 dark:focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                                                    >
                                                        <span>{suggestion}</span>
                                                        {isLoadingSuggestion ? (
                                                            <Icon name="loader" className="w-4 h-4 animate-spin" />
                                                        ) : (
                                                            <Icon name="sparkles" className="w-4 h-4 opacity-70" />
                                                        )}
                                                    </button>
                                                    {generatedSuggestion && (
                                                        <SuggestedDesign idea={generatedSuggestion} onImageClick={onImageClick} />
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                    {activeTab === 'accessibility' && (
                        <div className="space-y-6">
                           {isLoading && <BackendInfoSection title="Accessibility Report" isLoading />}
                           {!isLoading && !error && designIdea && (
                                <BackendInfoSection title="Accessibility Report" content={designIdea.accessibilityNotes} />
                           )}
                           {!isLoading && (error || !designIdea) && (
                                <p className="text-gray-500 dark:text-gray-400">The accessibility report will appear here.</p>
                           )}
                        </div>
                    )}
                    {activeTab === 'backend' && (
                         <div className="space-y-6">
                            {isLoading && (
                                <>
                                    <BackendInfoSection title="Database Model" isLoading />
                                    <BackendInfoSection title="API Routes" isLoading />
                                    <BackendInfoSection title="Backend Notes" isLoading />
                                </>
                            )}
                            {!isLoading && !error && designIdea && (
                                <>
                                    <BackendInfoSection title="Database Model" content={designIdea.databaseModel} />
                                    <BackendInfoSection title="API Routes" content={designIdea.apiRoutes} />
                                    <BackendInfoSection title="Backend Notes" content={designIdea.backendNotes} />
                                </>
                            )}
                            {!isLoading && (error || !designIdea) && (
                                <p className="text-gray-500 dark:text-gray-400">Backend details will be generated here once a design is created.</p>
                            )}
                        </div>
                    )}
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
};