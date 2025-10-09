import { createOpenAI } from "@ai-sdk/openai";

export const openai = createOpenAI({
	baseURL: `https://gateway.ai.cloudflare.com/v1/${process.env.CLOUDFLARE_ACCOUNT_ID}/${process.env.CLOUDFLARE_GATEWAY_ID}/openai`,
});
