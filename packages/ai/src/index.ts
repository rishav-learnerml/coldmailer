export interface AIResult {
  text: string;
  usage?: Record<string, any>;
}

export interface AIClient {
  generate: (prompt: string, opts?: Record<string, any>) => Promise<AIResult>;
}

export function createAIClient(provider: string, key?: string): AIClient {
  return {
    generate: async (prompt: string) => {
      return {
        text: `FAKE_RESPONSE for provider=${provider}: ${prompt.slice(0, 80)}`,
      };
    },
  };
}
