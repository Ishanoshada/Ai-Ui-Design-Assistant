export type Theme = 'light' | 'dark';

export type Platform = 'App' | 'Web';

export interface UIDesignRequest {
  componentType: string;
  designStyle: string;
  customPrompt: string;
  platform: Platform;
  isSuggestion?: boolean;
}

export interface UIDesignIdea {
  description: string;
  imageUrl: string;
  platform: Platform;
  databaseModel: string;
  apiRoutes: string;
  backendNotes: string;
  pageSuggestions: string[];
  accessibilityNotes: string;
}

export interface GeminiResponseSchema {
    description: string;
    imagePrompt: string;
    databaseModel: string;
    apiRoutes: string;
    backendNotes: string;
    pageSuggestions: string[];
    accessibilityNotes: string;
}