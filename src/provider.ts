import {
  ProviderV3,
  EmbeddingModelV3,
  LanguageModelV3,
} from "@ai-sdk/provider";

interface DatabricksProvider extends ProviderV3 {
  (modelid: string): LanguageModelV3;

  /**
   * Creates a model for text generation.
   */
  languageModel(modelId: string): LanguageModelV3;

  /**
   * Creates a model for text generation.
   */
  chat(modelId: string): LanguageModelV3;

  /**
   * Creates a model for text embeddings
   */
  embedding(modelId: string): EmbeddingModelV3;

  /**
   * Creates a model for text embeddings.
   */
  embeddingModel: (modelId: string) => EmbeddingModelV3;
}

interface DatabricksProviderSettings {
  host?: string;
  token?: string;
  headers?: Record<string, string>;
}

/**
Create a Databricks AI provider instance.
 */
export function createDatabricks(
  options: DatabricksProviderSettings = {},
): DatabricksProvider {
  const createChatModel = (
    modelId: string,
    settings?: DatabricksProviderSettings,
  ) => { };

  const provider = function (
    modelId: string,
    settings?: DatabricksProviderSettings,
  ) {
    if (new.target) {
      throw new Error(
        "The model factory function cannot be called with the new keyword",
      );
    }

    return createChatModel(modelId, settings);
  };
}
/**
Default Databricks provider instance.
 */
export const databricks = createDatabricks();
