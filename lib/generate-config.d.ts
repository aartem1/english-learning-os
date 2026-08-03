export type ConfigInput = {
  locale?: "en" | "ru";
  platform: "chatgpt" | "claude";
  level: string;
  goal: string;
  customGoal?: string;
  focuses: string[];
  duration: number;
  frequency: number;
  format: "voice" | "mixed" | "text";
  feedback: string;
};

export function generateBootstrapPrompt(input: ConfigInput): string;
