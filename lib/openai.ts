import OpenAI from "openai";

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  // Keep server startup clear when key is missing.
  console.warn("OPENAI_API_KEY is not set.");
}

export const openai = new OpenAI({
  apiKey,
});
