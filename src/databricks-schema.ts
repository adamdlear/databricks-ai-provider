import {
  createJsonErrorResponseHandler,
  createJsonResponseHandler,
} from "@ai-sdk/provider-utils";
import { z } from "zod/v4";

const databricksChatResponseSchema = z.object({
  choices: z.array(
    z.object({
      finishReason: z.string(),
      index: z.int32(),
      logprobs: z.int32(),
      message: z.object({
        content: z.string(),
        role: z.enum(["system", "user", "assistant"]),
      }),
      text: z.string(),
    }),
  ),
  created: z.int64(),
  data: z.array(
    z.object({
      embedding: z.array(z.float32()),
      index: z.int32(),
      object: z.enum(["embedding"]),
    }),
  ),
  id: z.string(),
  model: z.string(),
  object: z.enum(["text_completion", "chat.completion", "list"]),
  predictions: z.array(z.any()),
  usage: z.object({
    completion_tokens: z.int32(),
    prompt_tokens: z.int32(),
    total_tokens: z.int32(),
  }),
});

const databricksErrorDataSchema = z.object({
  error_code: z.string(),
  message: z.string(),
});

export type DatabricksDataError = z.infer<typeof databricksErrorDataSchema>;

export const databricksResponseHandler = createJsonResponseHandler(
  databricksChatResponseSchema,
);

export const databricksFailedResponseHandler = createJsonErrorResponseHandler({
  errorSchema: databricksErrorDataSchema,
  errorToMessage: (data) => data.message,
});
