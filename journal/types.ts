
export interface PromptPattern {
  id: number;
  parts: string[]; // Splitting the sentence by blanks
  fullText: string;
}

export interface ReflectionEntry {
  id: string;
  date: string;
  promptId: number;
  inputs: string[];
  feedback: string;
  timestamp: number;
}
