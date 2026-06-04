import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionHero } from "@/components/SectionHero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Truck, Wrench, ShieldCheck, Headphones, BookOpen, GraduationCap } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Medical Equipment Services Zimbabwe | Installation, Maintenance & Support" },
      { name: "description", content: "Medical equipment supply, installation, preventive maintenance, repairs, biomedical consulting and training across Zimbabwe." },
      { property: "og:title", content: "Our Services" },
      { property: "og:description", content: "Supply, installation, maintenance, training and support." },
      { property: "og:url", content: "https://www.infinitebiomedsol.com/services" },
    ],
    links: [{ rel: "canonical", href: "https://www.infinitebiomedsol.com/services" }],
  }),
  component: Services,
});

const services = [
  { icon: Truck, t: "Medical Equipment Supply", d: "Reliable sourcing and supply of high-quality medical equipment from trusted global manufacturers." },
  { icon: Wrench, t: "Equipment Installation", d: "Professional installation and setup services with certified biomedical engineers." },
  { icon: ShieldCheck, t: "Preventive Maintenance", d: "Scheduled maintenance programs that maximize uptime and extend equipment life." },
  { icon: Headphones, t: "Repairs & Technical Support", d: "Fast-response technical support and on-site repairs across Zimbabwe." },
  { icon: BookOpen, t: "Biomedical Consulting", d: "Expert guidance on equipment procurement and healthcare facility planning." },
  { icon: GraduationCap, t: "Equipment Training", d: "Hands-on training for clinical and engineering staff on safe equipment use." },
];

function Services() {
  return (
    <>
      <SectionHero eyebrow="Services" title="End-to-End Biomedical Engineering Services" subtitle="From procurement to lifetime support — we keep your equipment performing." />
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <Card key={s.t} className="p-7 hover:shadow-elegant transition-shadow">
            <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-brand-red to-brand-blue text-white flex items-center justify-center mb-4"><s.icon className="h-6 w-6" /></div>
            <h3 className="font-semibold text-lg">{s.t}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
          </Card>
        ))}
      </section>
      <section className="text-center pb-20"><Button asChild size="lg" className="bg-accent hover:bg-accent/90"><Link to="/contact">Get a Service Quote</Link></Button></section>
    </>
  );
}
