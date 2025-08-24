import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-12">
            <div className="container mx-auto px-4 py-6 text-center text-gray-500 dark:text-gray-400 text-sm">
                <div className="flex flex-col items-center gap-2">
                    <div className="flex items-center gap-4">
                        <a href="https://ishanoshada.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                            ishanoshada.com
                        </a>
                        <span className="text-gray-300 dark:text-gray-700">|</span>
                        <a href="https://github.com/ishanoshada" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                            GitHub
                        </a>
                    </div>
                    <p>
                        For backend architecture, visit the{' '}
                        <a href="https://backend-ai.ishanoshada.com/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary-600 dark:text-primary-400 hover:underline">
                            Backend AI Assistant
                        </a>.
                    </p>
                    <p className="mt-2">Powered by Google Gemini &copy; {new Date().getFullYear()}</p>
                </div>
            </div>
        </footer>
    );
};
