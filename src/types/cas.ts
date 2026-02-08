export interface CASResult {
  input: string;
  output: string;
  latex: string;
  error?: string;
}

export interface CASHistoryEntry {
  input: string;
  output: string;
  latex: string;
  isError: boolean;
}
