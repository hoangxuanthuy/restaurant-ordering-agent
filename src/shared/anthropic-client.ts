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
 * One client per process. The SDK already retries 408/409/429/5xx, timeouts and connection
 * errors with exponential backoff (honouring `retry-after`). 40 s per attempt and 3 retries
 * keep one call that keeps timing out at about 160 s, under the eval's 180 s per turn. A turn
 * that makes several calls can still run over; the eval then records it as an agent error.
 */
export function defaultClient(): Anthropic {
  shared ??= new Anthropic({ maxRetries: 3, timeout: 40_000 });
  return shared;
}
