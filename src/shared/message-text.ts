import type Anthropic from "@anthropic-ai/sdk";

/** Joins the visible text blocks of a response. Thinking and tool blocks are not customer-facing. */
export function textOf(content: Anthropic.ContentBlock[]): string {
  return content
    .filter((block): block is Anthropic.TextBlock => block.type === "text")
    .map((block) => block.text)
    .join("\n")
    .trim();
}
