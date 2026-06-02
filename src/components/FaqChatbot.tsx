import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { MessageCircle, X, Send, Loader2, UserPlus } from "lucide-react";
import { chatWithFaqBot } from "@/lib/chat.functions";
import { submitLead } from "@/lib/leads.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

type Msg = { role: "user" | "assistant"; content: string };
type LeadForm = { name: string; company: string; phone: string; email: string; product: string; notes: string };

const EMPTY_LEAD: LeadForm = { name: "", company: "", phone: "", email: "", product: "", notes: "" };
const SALES_KEYWORDS = ["quote", "price", "pricing", "cost", "buy", "purchase", "order", "sales"];

const SUGGESTIONS = [
  "What products do you sell?",
  "Do you offer maintenance services?",
  "How can I request a quote?",
  "Where are you located?",
];

const WELCOME: Msg = {
  role: "assistant",
  content:
    "Hi! I'm the Infinite Biomedical Solutions assistant. Ask me about our medical equipment, services, or how to get a quote.",
};

export function FaqChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showLead, setShowLead] = useState(false);
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [submittingLead, setSubmittingLead] = useState(false);
  const [lead, setLead] = useState<LeadForm>(EMPTY_LEAD);
  const scrollRef = useRef<HTMLDivElement>(null);
  const chat = useServerFn(chatWithFaqBot);
  const sendLead = useServerFn(submitLead);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, showLead]);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    const next: Msg[] = [...messages, { role: "user", content: trimmed }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const history = next.filter((m) => m !== WELCOME).slice(-10);
      const { reply } = await chat({ data: { messages: history } });
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: reply || "Sorry, I didn't catch that. Could you rephrase?" },
      ]);
      const lower = trimmed.toLowerCase();
      if (!leadSubmitted && !showLead && SALES_KEYWORDS.some((k) => lower.includes(k))) {
        setLead((l) => ({ ...l, product: l.product || trimmed.slice(0, 200) }));
        setShowLead(true);
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "Great — I can hand you off to our sales team. Please share a few quick details below and we'll be in touch within one business day.",
          },
        ]);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong.";
      toast.error(msg);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, I'm having trouble responding right now. Please call +263 78 681 9657 or email infinitebiomedsolutions@gmail.com.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const openLead = () => {
    if (leadSubmitted) return;
    setShowLead(true);
  };

  const onLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingLead) return;
    // Quick client-side checks; server validates again with Zod.
    if (!lead.name.trim() || !lead.phone.trim() || !lead.email.trim() || !lead.product.trim()) {
      toast.error("Please fill in name, phone, email, and product.");
      return;
    }
    setSubmittingLead(true);
    try {
      await sendLead({ data: lead });
      setLeadSubmitted(true);
      setShowLead(false);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Thanks ${lead.name.split(" ")[0]}! Your request for "${lead.product}" has been sent to our sales team. We'll contact you at ${lead.email} or ${lead.phone} within one business day.`,
        },
      ]);
      toast.success("Lead sent to sales team.");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not submit details.";
      toast.error(msg);
    } finally {
      setSubmittingLead(false);
    }
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open FAQ chatbot"
          className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand-red text-white shadow-elegant hover:scale-110 transition-transform"
          style={{ boxShadow: "0 8px 24px color-mix(in oklab, var(--brand-red) 45%, transparent)" }}
        >
          <MessageCircle className="h-7 w-7" />
        </button>
      )}

      {open && (
        <div className="fixed bottom-5 right-5 z-50 flex w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-elegant sm:w-96">
          <div className="flex items-center justify-between bg-brand-blue px-4 py-3 text-white">
            <div>
              <p className="text-sm font-semibold">Ask Infinite Biomedical</p>
              <p className="text-xs opacity-80">FAQ assistant · replies in seconds</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chatbot"
              className="rounded-md p-1 hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div ref={scrollRef} className="flex max-h-96 min-h-64 flex-1 flex-col gap-3 overflow-y-auto bg-muted/30 p-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto bg-brand-blue text-white"
                    : "mr-auto bg-background border border-border text-foreground"
                }`}
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="mr-auto flex items-center gap-2 rounded-2xl border border-border bg-background px-3 py-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" /> Thinking…
              </div>
            )}
            {messages.length === 1 && !loading && (
              <div className="mt-2 flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="rounded-full border border-border bg-background px-3 py-1 text-xs text-foreground hover:bg-accent hover:text-accent-foreground"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            {showLead && !leadSubmitted && (
              <form onSubmit={onLeadSubmit} className="rounded-2xl border border-border bg-background p-3 text-sm space-y-2">
                <div className="flex items-center gap-2 text-foreground font-semibold">
                  <UserPlus className="h-4 w-4 text-brand-red" /> Talk to sales
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="col-span-2">
                    <Label htmlFor="lead-name" className="text-xs">Name *</Label>
                    <Input id="lead-name" required value={lead.name} onChange={(e) => setLead({ ...lead, name: e.target.value })} />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="lead-company" className="text-xs">Company / Hospital</Label>
                    <Input id="lead-company" value={lead.company} onChange={(e) => setLead({ ...lead, company: e.target.value })} />
                  </div>
                  <div>
                    <Label htmlFor="lead-phone" className="text-xs">Phone *</Label>
                    <Input id="lead-phone" required value={lead.phone} onChange={(e) => setLead({ ...lead, phone: e.target.value })} />
                  </div>
                  <div>
                    <Label htmlFor="lead-email" className="text-xs">Email *</Label>
                    <Input id="lead-email" type="email" required value={lead.email} onChange={(e) => setLead({ ...lead, email: e.target.value })} />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="lead-product" className="text-xs">Product required *</Label>
                    <Input id="lead-product" required placeholder="e.g. Hospital beds, Patient monitor" value={lead.product} onChange={(e) => setLead({ ...lead, product: e.target.value })} />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="lead-notes" className="text-xs">Notes</Label>
                    <Textarea id="lead-notes" rows={2} value={lead.notes} onChange={(e) => setLead({ ...lead, notes: e.target.value })} />
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-1">
                  <Button type="button" variant="ghost" size="sm" onClick={() => setShowLead(false)} disabled={submittingLead}>
                    Cancel
                  </Button>
                  <Button type="submit" size="sm" disabled={submittingLead} className="bg-brand-red hover:bg-brand-red/90 text-white">
                    {submittingLead ? <Loader2 className="h-4 w-4 animate-spin" /> : "Send to sales"}
                  </Button>
                </div>
              </form>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="border-t border-border bg-background p-3"
          >
            <div className="flex items-center gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question…"
                maxLength={500}
                disabled={loading}
                aria-label="Message"
              />
              <Button type="submit" size="icon" disabled={loading || !input.trim()} aria-label="Send">
                <Send className="h-4 w-4" />
              </Button>
            </div>
            {!leadSubmitted && !showLead && (
              <button
                type="button"
                onClick={openLead}
                className="mt-2 inline-flex items-center gap-1 text-xs text-brand-red hover:underline"
              >
                <UserPlus className="h-3 w-3" /> Talk to sales — share your details
              </button>
            )}
          </form>
        </div>
      )}
    </>
  );
}