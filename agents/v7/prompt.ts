import { SYSTEM_PROMPT_DYNAMIC_BOUNDARY } from "@anthropic-ai/claude-agent-sdk";
import type { RestaurantInfo } from "../../eval-kit/src/backend/restaurant-backend";
import { v5PromptSections } from "../v5/prompt";

/**
 * v5's prompt, word for word, in an order that caches. The SDK caches the system prompt as one
 * block, and v5 put the clock third: every conversation started at a different minute wrote the
 * whole prompt to the cache again. Here everything that is the same for every conversation
 * comes first, and the clock last, after the SDK's boundary marker, so the part before it is
 * cached once and shared by every conversation.
 */
export function buildV7SystemPrompt(info: RestaurantInfo): string[] {
  const { role, language, restaurant, rules, now } = v5PromptSections(info);
  return [[role, language, restaurant, rules].join("\n\n"), SYSTEM_PROMPT_DYNAMIC_BOUNDARY, now];
}
