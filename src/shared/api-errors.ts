import Anthropic from "@anthropic-ai/sdk";

export type ApiFailureKind = "rate_limited" | "overloaded" | "server_error" | "network" | "fatal";

export interface ApiFailure {
  kind: ApiFailureKind;
  /** True when the failure is transient: tell the customer to retry instead of crashing. */
  transient: boolean;
  /** Short technical description for logs (never shown to the customer). */
  detail: string;
}

/**
 * Classifies an error thrown by the Anthropic SDK using its typed error classes,
 * never by matching message text. Order matters: the most specific class comes first.
 *
 * By the time an error reaches us the SDK has already retried transient failures
 * (`maxRetries`), so a transient error here means "still failing after backoff".
 */
export function classifyApiError(error: unknown): ApiFailure {
  if (error instanceof Anthropic.RateLimitError) {
    return { kind: "rate_limited", transient: true, detail: `429 ${error.requestID ?? ""}`.trim() };
  }
  if (error instanceof Anthropic.OverloadedError) {
    return { kind: "overloaded", transient: true, detail: `529 ${error.requestID ?? ""}`.trim() };
  }
  if (error instanceof Anthropic.InternalServerError) {
    return { kind: "server_error", transient: true, detail: `${error.status} ${error.requestID ?? ""}`.trim() };
  }
  // APIConnectionTimeoutError extends APIConnectionError, which itself extends APIError,
  // so this check must come before any generic APIError branch.
  if (error instanceof Anthropic.APIConnectionError) {
    return { kind: "network", transient: true, detail: error.name };
  }
  if (error instanceof Anthropic.APIError) {
    // 400/401/403/404/413...: a bug or a configuration problem. Retrying will not help.
    return { kind: "fatal", transient: false, detail: `${error.status ?? "?"} ${error.type ?? error.name}` };
  }
  return { kind: "fatal", transient: false, detail: error instanceof Error ? error.name : String(error) };
}

/**
 * What the customer reads when the model is unavailable. Vietnamese is the restaurant's
 * default language; the hotline gives the customer a way forward instead of a dead end.
 */
export function apologyFor(failure: ApiFailure, hotline: string): string {
  const reason = failure.kind === "network" ? "kết nối của hệ thống đang chập chờn" : "hệ thống đang quá tải";
  return `Dạ xin lỗi anh/chị, ${reason} nên em chưa trả lời được ngay. Anh/chị nhắn lại giúp em sau ít phút, hoặc gọi hotline ${hotline} để được hỗ trợ liền nhé.`;
}
