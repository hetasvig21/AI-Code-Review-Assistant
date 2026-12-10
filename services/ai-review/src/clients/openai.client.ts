export interface OpenAIClientConfig {
  apiKey: string;
  model?: string;
}

export function createOpenAIClientConfig(config?: Partial<OpenAIClientConfig>): OpenAIClientConfig {
  return {
    apiKey: config?.apiKey ?? process.env.OPENAI_API_KEY ?? "",
    model: config?.model ?? process.env.OPENAI_MODEL ?? "gpt-4o",
  };
}
