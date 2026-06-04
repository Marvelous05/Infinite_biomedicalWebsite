import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionHero } from "@/components/SectionHero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Factory, Truck, BadgeDollarSign, ShieldCheck, Settings } from "lucide-react";

export const Route = createFileRoute("/manufacturing")({
  head: () => ({
    meta: [
      { title: "Locally Manufactured Medical Equipment Zimbabwe | Infinite Biomedical" },
      { name: "description", content: "We manufacture IV drip stands, cardiac tables, hospital furniture and custom medical equipment in Zimbabwe." },
      { property: "og:title", content: "Locally Manufactured Medical Equipment" },
      { property: "og:description", content: "Zimbabwean-made hospital furniture and biomedical equipment." },
      { property: "og:url", content: "https://www.infinitebiomedsol.com/manufacturing" },
    ],
    links: [{ rel: "canonical", href: "https://www.infinitebiomedsol.com/manufacturing" }],
  }),
  component: Manufacturing,
});

function Manufacturing() {
  const products = ["IV Drip Stands", "Cardiac Tables", "Hospital Furniture", "Custom Medical Equipment Solutions"];
  const benefits = [
    { icon: Factory, t: "Locally Produced" }, { icon: Truck, t: "Faster Delivery" },
    { icon: BadgeDollarSign, t: "Cost Effective" }, { icon: ShieldCheck, t: "Quality Assured" }, { icon: Settings, t: "Customizable Designs" },
  ];
  return (
    <>
      <SectionHero eyebrow="Manufacturing" title="Locally Manufactured Medical Equipment" subtitle="Innovative healthcare products designed for African healthcare environments." />
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8 grid gap-12 lg:grid-cols-2 items-start">
        <div>
          <h2 className="text-2xl font-bold mb-5">Manufactured Products</h2>
          <div className="space-y-3">
            {products.map((p) => (
              <Card key={p} className="p-5 flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-brand-red" />
                <span className="font-semibold">{p}</span>
              </Card>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-5">Benefits</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((b) => (
              <Card key={b.t} className="p-5">
                <b.icon className="h-7 w-7 text-brand-blue" />
                <p className="mt-3 font-semibold">{b.t}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <section className="text-center pb-20"><Button asChild size="lg" className="bg-accent hover:bg-accent/90"><Link to="/contact">Commission Custom Equipment</Link></Button></section>
    </>
  );
}
