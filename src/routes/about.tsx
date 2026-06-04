import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionHero } from "@/components/SectionHero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lightbulb, ShieldCheck, Heart, Users, Leaf, Award } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Infinite Biomedical Solutions Zimbabwe" },
      { name: "description", content: "Learn about Infinite Biomedical Solutions — a Zimbabwean medical equipment manufacturer and supplier committed to improving healthcare through continuous innovation." },
      { property: "og:title", content: "About Infinite Biomedical Solutions" },
      { property: "og:description", content: "Zimbabwean medical equipment manufacturer and supplier, founded 2024." },
      { property: "og:url", content: "https://www.infinitebiomedsol.com/about" },
    ],
    links: [{ rel: "canonical", href: "https://www.infinitebiomedsol.com/about" }],
  }),
  component: About,
});

const values = [
  { icon: Lightbulb, t: "Innovation" },
  { icon: ShieldCheck, t: "Quality" },
  { icon: Heart, t: "Integrity" },
  { icon: Users, t: "Customer Focus" },
  { icon: Leaf, t: "Sustainability" },
  { icon: Award, t: "Excellence" },
];

function About() {
  return (
    <>
      <SectionHero eyebrow="About Us" title="About Infinite Biomedical Solutions" subtitle="Improving health through continuous innovation." />
      <section className="mx-auto max-w-4xl px-4 py-16 lg:px-8 prose prose-slate">
        <p className="text-lg leading-relaxed text-foreground">Infinite Biomedical Solutions is a Zimbabwean medical equipment manufacturer and supplier committed to improving healthcare through continuous innovation. Founded in 2024, we specialize in developing, supplying, and supporting medical equipment that enhances healthcare delivery and patient outcomes.</p>
        <p className="mt-4 text-base text-muted-foreground leading-relaxed">Our commitment to engineering excellence, quality assurance, and customer satisfaction has positioned us as a trusted partner for healthcare institutions throughout Zimbabwe.</p>
      </section>

      <section className="bg-secondary/40 py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 grid gap-8 md:grid-cols-2">
          <Card className="p-8">
            <p className="text-xs uppercase tracking-widest text-brand-red font-semibold">Mission</p>
            <p className="mt-3 text-lg text-foreground leading-relaxed">To provide innovative, reliable, and affordable medical equipment solutions that improve healthcare outcomes across Africa.</p>
          </Card>
          <Card className="p-8">
            <p className="text-xs uppercase tracking-widest text-brand-red font-semibold">Vision</p>
            <p className="mt-3 text-lg text-foreground leading-relaxed">To become Zimbabwe's leading medical equipment manufacturer and supplier, recognized for innovation, quality, and exceptional customer service.</p>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <h2 className="text-3xl font-bold text-center">Our Core Values</h2>
        <div className="mt-10 grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {values.map((v) => (
            <Card key={v.t} className="p-6 text-center">
              <v.icon className="mx-auto h-8 w-8 text-brand-blue" />
              <p className="mt-3 font-semibold">{v.t}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 lg:px-8 text-center">
        <Button asChild size="lg" className="bg-accent hover:bg-accent/90"><Link to="/contact">Partner With Us</Link></Button>
      </section>
    </>
  );
}
