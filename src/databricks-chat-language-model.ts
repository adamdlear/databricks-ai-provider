import type {
  LanguageModelV3,
  LanguageModelV3CallOptions,
} from "@ai-sdk/provider";
import { combineHeaders, postJsonToApi } from "@ai-sdk/provider-utils";
import {
  databricksFailedResponseHandler,
  databricksResponseHandler,
} from "./databricks-schema";
import type { DatabricksServingEndpointInvocationRequest } from "./databricks-types";

interface DatabricksChatConfig {
  provider: string;
  host: string;
}

export class DatabricksChatLanguageModel implements LanguageModelV3 {
  readonly specificationVersion = "v3";

  readonly modelId: string;
  readonly config: DatabricksChatConfig;

  constructor(modelId: string, config: DatabricksChatConfig) {
    this.modelId = modelId;
    this.config = config;
  }

  get provider(): string {
    return this.config.provider;
  }

  private getArgs(options: LanguageModelV3CallOptions) {
    const args: DatabricksServingEndpointInvocationRequest = {};
    return { args, warnings: [] };
  }

  async doGenerate(options: LanguageModelV3CallOptions) {
    const { args: body, warnings } = this.getArgs(options);

    const headers = combineHeaders();

    const {
      responseHeaders,
      value: response,
      rawValue: rawResponse,
    } = await postJsonToApi({
      url: `${this.config.host}/serving-endpoints/${this.modelId}/invocations`,
      headers: {},
      body,
      failedResponseHandler: databricksFailedResponseHandler,
      successfulResponseHandler: databricksResponseHandler,
    });

    const choice = response.choices[0];
  }

  async doStream(options: LanguageModelV3CallOptions) {}
}
