/**
 * Free AI text API — Pollinations (https://pollinations.ai)
 *
 * No API key, no signup, no billing. It exposes an OpenAI-compatible
 * chat endpoint, so we can send the whole conversation (system + history)
 * and get a normal assistant reply back.
 *
 * Docs: https://github.com/pollinations/pollinations/blob/master/APIDOCS.md
 *
 * NOTE: this is a free community-run service — it can be slower or
 * rate-limited under heavy use. If you outgrow it, swap this file for
 * OpenAI/Anthropic/etc. by changing sendChatMessage() only; nothing
 * else in the app needs to change.
 */

const CHAT_ENDPOINT = "https://text.pollinations.ai/openai";

const SYSTEM_PROMPT =
  "You are a helpful, friendly AI assistant inside a demo chat app. " +
  "Keep answers concise and conversational unless the user asks for detail.";

/**
 * @param {{role: "user"|"assistant", content: string}[]} history
 * @returns {Promise<string>} assistant reply text
 */
export async function sendChatMessage(history) {
  const res = await fetch(CHAT_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "openai",
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...history],
    }),
  });

  if (!res.ok) {
    throw new Error(
      `The chat API returned an error (status ${res.status}). It may be rate-limited — try again in a moment.`
    );
  }

  const data = await res.json();
  const reply = data?.choices?.[0]?.message?.content;

  if (!reply) {
    throw new Error("The chat API returned an empty response. Try again.");
  }

  return reply.trim();
}
