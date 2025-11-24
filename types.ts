export interface ViralContent {
  hook: string;
  title: string;
  caption: string;
  scriptGuide: string; // Instructions for 8-15s video
}

export interface GeneratedResult {
  id: string;
  timestamp: number;
  niche: string;
  topic: string;
  tone: string;
  contents: ViralContent[];
}

export interface VideoViralResult {
  id: string;
  timestamp: number;
  topic: string;
  itemCount: number;
  screenTitle: string; // Block 1
  viralHook: string;   // Block 2
  captionList: string; // Block 3
  hashtags: string[];
}

export interface ShortScriptContent {
  spokenScript: string;
  onScreenText: string[];
  editingInstructions: string;
  caption: string;
  hashtags: string[];
}

export interface ShortScriptResult {
  id: string;
  timestamp: number;
  niche: string;
  promise: string;
  content: ShortScriptContent;
}

export interface AiEditorContent {
  editingTimeline: string;
  automaticCuts: string;
  dynamicZoom: string;
  onScreenTitle: string;
  captionsStyle: string;
  backgroundFootage: string;
  audioTrack: string;
  finalCTA: string;
}

export interface AiEditorResult {
  id: string;
  timestamp: number;
  niche: string;
  topic: string;
  title: string;
  content: AiEditorContent;
}

export enum ViewState {
  HOME = 'HOME',
  CREATE = 'CREATE',
  VIDEO_VIRAL = 'VIDEO_VIRAL',
  SHORT_SCRIPT = 'SHORT_SCRIPT',
  AI_EDITOR = 'AI_EDITOR',
  HISTORY = 'HISTORY',
  PROFILE = 'PROFILE'
}

export interface UserProfile {
  name: string;
  brandTone: string;
}