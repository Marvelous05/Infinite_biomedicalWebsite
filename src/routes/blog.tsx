import { createFileRoute } from "@tanstack/react-router";
import { SectionHero } from "@/components/SectionHero";
import { Card } from "@/components/ui/card";
import { BookOpen } from "lucide-react";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Healthcare & Medical Equipment Blog | Infinite Biomedical Zimbabwe" },
      { name: "description", content: "Insights on medical equipment procurement, patient monitoring, biomedical technology and hospital management in Zimbabwe." },
      { property: "og:title", content: "Healthcare Equipment Blog" },
      { property: "og:description", content: "Articles on hospital equipment, biomedical technology and healthcare in Zimbabwe." },
      { property: "og:url", content: "https://www.infinitebiomedsol.com/blog" },
    ],
    links: [{ rel: "canonical", href: "https://www.infinitebiomedsol.com/blog" }],
  }),
  component: Blog,
});

const posts = [
  { t: "Top Medical Equipment Every Modern Hospital Needs", d: "Essential gear for delivering safe, efficient inpatient and outpatient care." },
  { t: "Choosing the Right Patient Monitoring Equipment", d: "How to pick monitors that match your clinical workflow and budget." },
  { t: "Benefits of Locally Manufactured Medical Equipment in Zimbabwe", d: "Faster delivery, lower cost and tailored designs for African healthcare." },
  { t: "How Biomedical Technology Improves Patient Outcomes", d: "From diagnostics to therapy — the impact of modern biomedical engineering." },
  { t: "Guide to Hospital Equipment Procurement in Zimbabwe", d: "Procurement best practices for hospitals, clinics and NGOs." },
  { t: "Preventive Maintenance for Medical Equipment", d: "Why scheduled maintenance pays for itself many times over." },
  { t: "Future Trends in Healthcare Technology in Africa", d: "Connected devices, AI and remote care are reshaping African health systems." },
  { t: "Understanding Infusion Pumps and Patient Safety", d: "What to look for to minimize medication errors and improve safety." },
];

function Blog() {
  return (
    <>
      <SectionHero eyebrow="Blog" title="Insights on Healthcare Equipment & Biomedical Technology" subtitle="Articles to help Zimbabwean healthcare leaders make better procurement and clinical decisions." />
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <Card key={p.t} className="p-6 hover:shadow-elegant transition-shadow">
            <div className="h-10 w-10 rounded-md bg-primary/10 text-primary flex items-center justify-center"><BookOpen className="h-5 w-5" /></div>
            <h3 className="mt-4 font-semibold leading-snug">{p.t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
            <p className="mt-4 text-xs uppercase tracking-widest text-brand-red font-semibold">Coming soon</p>
          </Card>
        ))}
      </section>
    </>
  );
}
