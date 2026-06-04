import { createFileRoute } from "@tanstack/react-router";
import { SectionHero } from "@/components/SectionHero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Infinite Biomedical Solutions Zimbabwe" },
      { name: "description", content: "Contact Infinite Biomedical Solutions in Harare, Zimbabwe. Request a quote, ask about products, or schedule a consultation." },
      { property: "og:title", content: "Contact Infinite Biomedical Solutions" },
      { property: "og:description", content: "Get in touch with our team in Harare, Zimbabwe." },
      { property: "og:url", content: "https://www.infinitebiomedsol.com/contact" },
    ],
    links: [{ rel: "canonical", href: "https://www.infinitebiomedsol.com/contact" }],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  company: z.string().trim().max(150).optional().or(z.literal("")),
  phone: z.string().trim().min(6).max(30),
  email: z.string().trim().email().max(255),
  product: z.string().trim().max(200).optional().or(z.literal("")),
  message: z.string().trim().min(1).max(2000),
});

function Contact() {
  const [form, setForm] = useState({ name: "", company: "", phone: "", email: "", product: "", message: "" });
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check your details.");
      return;
    }
    const body = encodeURIComponent(`Name: ${form.name}\nCompany: ${form.company}\nPhone: ${form.phone}\nProduct: ${form.product}\n\n${form.message}`);
    window.location.href = `mailto:infinitebiomedsolutions@gmail.com?subject=${encodeURIComponent("Quote request from " + form.name)}&body=${body}`;
    toast.success("Opening your email app...");
  };
  return (
    <>
      <SectionHero eyebrow="Contact" title="Talk to Our Sales Team" subtitle="Tell us what you need — we'll respond within one business day." />
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-1 space-y-4">
          <Card className="p-6"><Phone className="h-6 w-6 text-brand-red" /><p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">Phone</p><a href="tel:+263786819657" className="font-semibold">+263 78 681 9657</a></Card>
          <Card className="p-6"><Mail className="h-6 w-6 text-brand-red" /><p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">Email</p><a href="mailto:infinitebiomedsolutions@gmail.com" className="font-semibold break-all">infinitebiomedsolutions@gmail.com</a></Card>
          <Card className="p-6"><MapPin className="h-6 w-6 text-brand-red" /><p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">Address</p><p className="font-semibold">Harare, Zimbabwe</p></Card>
          <div className="rounded-lg overflow-hidden border border-border h-64">
            <iframe title="Harare map" src="https://www.google.com/maps?q=Harare,Zimbabwe&output=embed" className="w-full h-full" loading="lazy" />
          </div>
        </div>
        <Card className="lg:col-span-2 p-8">
          <h2 className="text-2xl font-bold">Request a Quote</h2>
          <p className="text-sm text-muted-foreground mt-1">Fill in your details and we'll get back to you.</p>
          <form onSubmit={onSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
            <div><Label htmlFor="name">Name *</Label><Input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div><Label htmlFor="company">Company</Label><Input id="company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} /></div>
            <div><Label htmlFor="phone">Phone *</Label><Input id="phone" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
            <div><Label htmlFor="email">Email *</Label><Input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div className="sm:col-span-2"><Label htmlFor="product">Product Required</Label><Input id="product" value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })} placeholder="e.g. Hospital beds, Patient monitor" /></div>
            <div className="sm:col-span-2"><Label htmlFor="message">Message *</Label><Textarea id="message" rows={5} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></div>
            <div className="sm:col-span-2 flex flex-wrap gap-3">
              <Button type="submit" size="lg" className="bg-accent hover:bg-accent/90">Send Request</Button>
              <Button asChild type="button" size="lg" variant="outline"><a href="https://wa.me/263786819657" target="_blank" rel="noopener noreferrer">WhatsApp Us</a></Button>
            </div>
          </form>
        </Card>
      </section>
    </>
  );
}
