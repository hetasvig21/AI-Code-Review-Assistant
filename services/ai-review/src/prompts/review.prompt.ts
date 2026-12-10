export interface ReviewPromptInput {
  filePath: string;
  diff: string;
  prTitle?: string;
}

export function buildReviewPrompt({ filePath, diff, prTitle }: ReviewPromptInput): string {
  const header = prTitle ? `Pull Request: ${prTitle}\n` : "";
  return `${header}File: ${filePath}\n\nDiff:\n\`\`\`diff\n${diff}\n\`\`\``;
}
