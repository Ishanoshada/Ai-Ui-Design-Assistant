import React, { useState } from 'react';
import type { UIDesignRequest, Platform } from '../types';
import { Icon } from './Icon';
import { ComboBox } from './ComboBox';
import { ADDITIONAL_DETAILS_SAMPLES } from '../constants';

interface ControlsProps {
  onGenerate: (request: UIDesignRequest) => void;
  isLoading: boolean;
  componentTypes: string[];
  designStyles: string[];
}

export const Controls: React.FC<ControlsProps> = ({ onGenerate, isLoading, componentTypes, designStyles }) => {
  const [componentType, setComponentType] = useState<string>(componentTypes[0] || '');
  const [designStyle, setDesignStyle] = useState<string>(designStyles[0] || '');
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [platform, setPlatform] = useState<Platform>('App');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate({ componentType, designStyle, customPrompt, platform });
  };

  const handleRandomize = () => {
    const randomComponent = componentTypes[Math.floor(Math.random() * componentTypes.length)];
    const randomStyle = designStyles[Math.floor(Math.random() * designStyles.length)];
    const randomDetails = ADDITIONAL_DETAILS_SAMPLES[Math.floor(Math.random() * ADDITIONAL_DETAILS_SAMPLES.length)];
    setComponentType(randomComponent);
    setDesignStyle(randomStyle);
    setCustomPrompt(randomDetails);
  };

  const commonLabelClasses = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1";
  const radioLabelClasses = "flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer p-2 rounded-md transition-colors";
  const radioInputClasses = "h-4 w-4 text-primary-600 border-gray-300 dark:border-gray-600 focus:ring-primary-500 bg-gray-100 dark:bg-gray-700";

  return (
    <div className="bg-white dark:bg-gray-800/50 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 sticky top-24">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Customize Your UI</h2>
        <button
          type="button"
          onClick={handleRandomize}
          disabled={isLoading}
          className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 focus:ring-offset-white dark:focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          aria-label="Randomize options"
          title="Randomize options"
        >
          <Icon name="shuffle" className="w-5 h-5" />
        </button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
            <label className={commonLabelClasses}>Platform</label>
            <div className="grid grid-cols-2 gap-2 bg-gray-100 dark:bg-gray-900 p-1 rounded-lg">
                 <label className={`${radioLabelClasses} ${platform === 'App' ? 'bg-white dark:bg-gray-700 shadow-sm' : ''}`}>
                    <input
                        type="radio"
                        name="platform"
                        value="App"
                        checked={platform === 'App'}
                        onChange={() => setPlatform('App')}
                        className={radioInputClasses}
                        disabled={isLoading}
                    />
                    App UI
                </label>
                <label className={`${radioLabelClasses} ${platform === 'Web' ? 'bg-white dark:bg-gray-700 shadow-sm' : ''}`}>
                    <input
                        type="radio"
                        name="platform"
                        value="Web"
                        checked={platform === 'Web'}
                        onChange={() => setPlatform('Web')}
                        className={radioInputClasses}
                        disabled={isLoading}
                    />
                    Web UI
                </label>
            </div>
        </div>
        <ComboBox
            id="component-type"
            label="Component Type"
            value={componentType}
            onChange={setComponentType}
            options={componentTypes}
            disabled={isLoading}
        />
        <ComboBox
            id="design-style"
            label="Design Style"
            value={designStyle}
            onChange={setDesignStyle}
            options={designStyles}
            disabled={isLoading}
        />
        <div>
          <label htmlFor="custom-prompt" className={commonLabelClasses}>Additional Details</label>
          <textarea
            id="custom-prompt"
            rows={4}
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="e.g., 'with a focus on accessibility', 'for a gaming app', 'use a pastel color scheme'"
            className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
            disabled={isLoading}
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center items-center gap-2 px-4 py-3 bg-primary-700 text-white font-semibold rounded-lg shadow-md hover:bg-primary-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 dark:focus:ring-offset-gray-900 disabled:bg-primary-900 disabled:cursor-not-allowed transition-all duration-200"
        >
          {isLoading ? (
            <>
              <Icon name="loader" className="w-5 h-5 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Icon name="sparkles" className="w-5 h-5" />
              Generate Idea
            </>
          )}
        </button>
      </form>
    </div>
  );
};