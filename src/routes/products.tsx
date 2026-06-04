import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionHero } from "@/components/SectionHero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Medical Equipment Products Zimbabwe | Infinite Biomedical Solutions" },
      { name: "description", content: "Browse hospital furniture, patient care, surgical, diagnostic, laboratory and specialized medical equipment supplied across Zimbabwe." },
      { property: "og:title", content: "Medical Equipment Products Zimbabwe" },
      { property: "og:description", content: "Hospital beds, patient monitors, surgical and diagnostic equipment." },
      { property: "og:url", content: "https://www.infinitebiomedsol.com/products" },
    ],
    links: [{ rel: "canonical", href: "https://www.infinitebiomedsol.com/products" }],
  }),
  component: Products,
});

const categories = [
  { name: "Hospital Furniture", items: ["Medical Beds", "Stretchers", "Examination Couches", "Medical Chairs", "Bedside Cabinets", "Overbed Tables", "Bedside Screens", "Mattresses"] },
  { name: "Patient Care Equipment", items: ["IV Poles", "Patient Monitors", "Infusion Pumps", "Oxygen Concentrators", "Suction Machines", "Pulse Oximeters", "Blood Pressure Monitors"] },
  { name: "Surgical Equipment", items: ["Operating Tables", "Operating Lamps", "Medical Pendants", "Anesthesia Machines", "Ventilators", "Diathermy Machines"] },
  { name: "Diagnostic Equipment", items: ["ECG Machines", "Ultrasound Machines", "Defibrillators", "X-Ray Machines", "Mammography Systems", "C-Arm Machines"] },
  { name: "Laboratory Equipment", items: ["Hematology Analyzers", "Blood Freezers", "Water Treatment Plants", "Autoclaves"] },
  { name: "Specialized Equipment", items: ["Infant Incubators", "Obstetric Beds", "Dental Chairs", "Rehabilitation Equipment"] },
];

function Products() {
  return (
    <>
      <SectionHero eyebrow="Products" title="Complete Range of Medical Equipment" subtitle="From hospital furniture to advanced diagnostic systems — quality solutions for every department." />
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8 space-y-12">
        {categories.map((cat) => (
          <div key={cat.name}>
            <div className="flex items-end justify-between flex-wrap gap-3 mb-5">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">{cat.name}</h2>
              <div className="h-px flex-1 bg-border mx-4 hidden md:block" />
              <Button asChild variant="outline" size="sm"><Link to="/contact">Request Quote</Link></Button>
            </div>
            <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {cat.items.map((item) => (
                <Card key={item} className="p-5 hover:border-primary hover:shadow-soft transition-all">
                  <CheckCircle2 className="h-5 w-5 text-brand-red mb-2" />
                  <p className="font-semibold text-sm">{item}</p>
                  <p className="mt-1 text-xs text-muted-foreground">Available on request — technical specifications and pricing.</p>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </section>
      <section className="bg-secondary/40 py-16 text-center">
        <h2 className="text-3xl font-bold">Can't find what you're looking for?</h2>
        <p className="mt-3 text-muted-foreground">We source and customize equipment to your facility's needs.</p>
        <Button asChild size="lg" className="mt-6 bg-accent hover:bg-accent/90"><Link to="/contact">Talk to Sales</Link></Button>
      </section>
    </>
  );
}
