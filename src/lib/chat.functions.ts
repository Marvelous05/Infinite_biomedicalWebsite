import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const messageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().min(1).max(2000),
});

const inputSchema = z.object({
  messages: z.array(messageSchema).min(1).max(20),
});

const SYSTEM_PROMPT = `You are the friendly FAQ assistant for Infinite Biomedical Solutions, a Zimbabwean medical equipment manufacturer and supplier founded in 2024 and based in Harare, Zimbabwe.

Company facts:
- Phone: +263 78 681 9657
- Email: infinitebiomedsolutions@gmail.com
- Location: Harare, Zimbabwe
- We manufacture and supply hospital furniture (beds, IV stands, cardiac tables), surgical equipment, diagnostic equipment, patient monitors, infusion pumps, and more.
- Services: installation, maintenance, training, biomedical consulting.
- Focus: locally manufactured medical equipment, innovation, and improving healthcare outcomes across Zimbabwe and Southern Africa.

Rules:
- Keep answers short (2-4 sentences), clear, and helpful.
- If a user wants a quote, pricing, or to buy something, direct them to the Contact page or to call/email above.
- If you don't know, say so honestly and suggest contacting the team.
- Never invent prices, certifications, or specifications.`;

export const chatWithFaqBot = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => inputSchema.parse(data))
  .handler(async ({ data }) => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) {
      throw new Error("AI service is not configured.");
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...data.messages,
        ],
      }),
    });

    if (response.status === 429) {
      throw new Error("Too many requests right now. Please try again in a moment.");
    }
    if (response.status === 402) {
      throw new Error("AI service is temporarily unavailable. Please contact us directly.");
    }
    if (!response.ok) {
      const errText = await response.text().catch(() => "");
      console.error("AI gateway error", response.status, errText);
      throw new Error("Sorry, I couldn't generate a response. Please try again.");
    }

    const json = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const reply = json.choices?.[0]?.message?.content?.trim() ?? "";
    return { reply };
  });