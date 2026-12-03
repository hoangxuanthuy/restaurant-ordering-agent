import Anthropic from "@anthropic-ai/sdk";

/**
 * The narrow slice of the SDK client our agents use. Agents take this interface instead of
 * the concrete client so unit tests can pass a scripted fake and run without network access.
 */
export interface MessagesClient {
  messages: {
    create(params: Anthropic.MessageCreateParamsNonStreaming): Promise<Anthropic.Message>;
  };
}

let shared: Anthropic | undefined;

/**
 * One client per process. The SDK already retries 408/409/429/5xx and connection errors with
 * exponential backoff (honouring `retry-after`); we raise the retry budget from 2 to 4 and
 * cap a single attempt at 60 s so one stuck request cannot eat the 180 s turn budget.
 */
export function defaultClient(): Anthropic {
  shared ??= new Anthropic({ maxRetries: 4, timeout: 60_000 });
  return shared;
}
