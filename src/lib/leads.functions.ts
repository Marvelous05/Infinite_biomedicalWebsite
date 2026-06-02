import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const leadSchema = z.object({
  name: z.string().trim().min(1).max(100),
  company: z.string().trim().max(150).optional().default(""),
  phone: z.string().trim().min(6).max(30).regex(/^[0-9+\-\s()]+$/, "Invalid phone"),
  email: z.string().trim().email().max(255),
  product: z.string().trim().min(1).max(200),
  notes: z.string().trim().max(2000).optional().default(""),
});

export type LeadInput = z.infer<typeof leadSchema>;

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => leadSchema.parse(data))
  .handler(async ({ data }) => {
    // Log the lead so the team can see it in server logs.
    // (Wire to email/CRM later by extending this handler.)
    console.log("[LEAD]", JSON.stringify({ ...data, receivedAt: new Date().toISOString() }));
    return { ok: true as const };
  });