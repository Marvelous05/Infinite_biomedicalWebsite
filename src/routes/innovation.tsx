import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionHero } from "@/components/SectionHero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pill, Activity, Cpu } from "lucide-react";

export const Route = createFileRoute("/innovation")({
  head: () => ({
    meta: [
      { title: "Innovation & Research | Infinite Biomedical Solutions Zimbabwe" },
      { name: "description", content: "Smart healthcare technologies, remote patient monitoring and automated systems researched and developed in Zimbabwe." },
      { property: "og:title", content: "Driving Healthcare Innovation" },
      { property: "og:description", content: "Research and development of smart healthcare technologies." },
      { property: "og:url", content: "https://www.infinitebiomedsol.com/innovation" },
    ],
    links: [{ rel: "canonical", href: "https://www.infinitebiomedsol.com/innovation" }],
  }),
  component: Innovation,
});

function Innovation() {
  const items = [
    { icon: Pill, t: "Automated Medication Dispensing Systems", d: "Reducing medication errors and improving pharmacy workflow." },
    { icon: Activity, t: "Remote Patient Monitoring Devices", d: "Connected vitals monitoring for rural and home-based care." },
    { icon: Cpu, t: "Smart Healthcare Technologies", d: "IoT-enabled equipment that integrates with hospital information systems." },
  ];
  return (
    <>
      <SectionHero eyebrow="Innovation & Research" title="Driving Healthcare Innovation" subtitle="At Infinite Biomedical Solutions, innovation is at the heart of everything we do." />
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <h2 className="text-2xl font-bold text-center">Future Innovations</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map((i) => (
            <Card key={i.t} className="p-7">
              <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-primary-glow text-white flex items-center justify-center"><i.icon className="h-6 w-6" /></div>
              <h3 className="mt-4 font-semibold">{i.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{i.d}</p>
            </Card>
          ))}
        </div>
        <p className="mt-12 text-center max-w-2xl mx-auto text-muted-foreground">Our research and development team continuously explores new solutions that improve patient safety and healthcare efficiency.</p>
        <div className="mt-8 text-center"><Button asChild size="lg" className="bg-accent hover:bg-accent/90"><Link to="/contact">Collaborate With Us</Link></Button></div>
      </section>
    </>
  );
}
