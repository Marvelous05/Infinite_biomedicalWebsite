import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShieldCheck, Factory, Headphones, Truck, BadgeDollarSign, Lightbulb, Stethoscope, HeartPulse, Activity, Syringe, Bed, Microscope, ArrowRight, Quote } from "lucide-react";
import hero from "@/assets/hero-medical.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Medical Equipment Supplier Zimbabwe | Infinite Biomedical Solutions" },
      { name: "description", content: "Leading medical equipment supplier and biomedical manufacturer in Zimbabwe. Hospital beds, patient monitors, IV stands, diagnostic and surgical equipment. Request a quote today." },
      { property: "og:title", content: "Medical Equipment Supplier Zimbabwe | Infinite Biomedical Solutions" },
      { property: "og:description", content: "Innovative medical equipment for hospitals, clinics and labs across Zimbabwe." },
      { property: "og:url", content: "https://www.infinitebiomedsol.com/" },
    ],
    links: [{ rel: "canonical", href: "https://www.infinitebiomedsol.com/" }],
  }),
  component: Index,
});

const whyUs = [
  { icon: ShieldCheck, title: "Quality Assured Equipment", desc: "Internationally compliant medical devices and rigorous QC at every stage." },
  { icon: Factory, title: "Local Manufacturing", desc: "Zimbabwean-made hospital furniture engineered for African healthcare." },
  { icon: Headphones, title: "After-Sales Support", desc: "Responsive technical support, training and preventive maintenance." },
  { icon: Truck, title: "Fast Delivery", desc: "Reliable logistics nationwide — from Harare to every province." },
  { icon: BadgeDollarSign, title: "Competitive Pricing", desc: "Direct supply and local production keep costs low without compromise." },
  { icon: Lightbulb, title: "Innovative Solutions", desc: "Smart healthcare technologies designed to improve patient outcomes." },
];

const featured = [
  { icon: Syringe, name: "IV Drip Stands" },
  { icon: HeartPulse, name: "Cardiac Tables" },
  { icon: Bed, name: "Hospital Beds" },
  { icon: Activity, name: "Stretchers" },
  { icon: Stethoscope, name: "Medical Trolleys" },
  { icon: Activity, name: "Patient Monitors" },
  { icon: Syringe, name: "Infusion Pumps" },
  { icon: Microscope, name: "Oxygen Concentrators" },
];

const industries = ["Hospitals", "Clinics", "Laboratories", "Private Practices", "NGOs", "Government Health Institutions"];

const testimonials = [
  { quote: "Reliable supplier with quality equipment delivered on time. Their after-sales support is excellent.", name: "Procurement Officer", role: "Private Hospital, Harare" },
  { quote: "Locally manufactured hospital beds at competitive prices — a real game changer for our clinic.", name: "Clinic Director", role: "Bulawayo" },
  { quote: "Professional team, world-class equipment, and they truly understand African healthcare needs.", name: "Medical Director", role: "NGO Health Programme" },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={hero} alt="Modern hospital room with medical equipment" className="h-full w-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-32 text-primary-foreground">
          <span className="inline-block rounded-full bg-accent/20 border border-accent/40 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent-foreground">Zimbabwe • Est. 2024</span>
          <h1 className="mt-4 text-4xl md:text-6xl font-extrabold tracking-tight max-w-4xl leading-tight">
            Leading Medical Equipment Supplier & Biomedical Solutions Provider in Zimbabwe
          </h1>
          <p className="mt-5 max-w-2xl text-base md:text-lg text-primary-foreground/90">
            Supplying and manufacturing innovative medical equipment that improves healthcare delivery, patient outcomes, and operational efficiency for hospitals, clinics, laboratories, and healthcare facilities across Zimbabwe.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-elegant">
              <Link to="/contact">Request a Quote <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-white/10 border-white/40 text-white hover:bg-white/20">
              <Link to="/products">View Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-red">Why Choose Us</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-foreground">Trusted by healthcare leaders across Zimbabwe</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((w) => (
            <Card key={w.title} className="p-6 hover:shadow-elegant transition-shadow border-border">
              <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center text-primary-foreground mb-4">
                <w.icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">{w.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{w.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-secondary/40 py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-red">Featured Products</p>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold">Healthcare equipment we supply</h2>
            </div>
            <Button asChild variant="outline"><Link to="/products">All Products <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
          </div>
          <div className="mt-10 grid gap-4 grid-cols-2 md:grid-cols-4">
            {featured.map((p) => (
              <Card key={p.name} className="p-6 text-center hover:border-primary transition-colors group cursor-pointer">
                <div className="mx-auto h-14 w-14 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <p.icon className="h-7 w-7" />
                </div>
                <p className="mt-3 text-sm font-semibold">{p.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-red">Industries Served</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold">Partnering with healthcare providers nationwide</h2>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {industries.map((i) => (
            <span key={i} className="rounded-full border border-border bg-card px-5 py-2 text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors">{i}</span>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gradient-to-br from-primary to-primary-glow py-20 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center">What our clients say</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-xl bg-white/10 backdrop-blur p-6 border border-white/20">
                <Quote className="h-6 w-6 text-accent mb-3" />
                <p className="text-sm leading-relaxed">"{t.quote}"</p>
                <div className="mt-4">
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-primary-foreground/70">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-r from-brand-red to-brand-blue p-10 md:p-16 text-white text-center shadow-elegant">
          <h2 className="text-3xl md:text-4xl font-bold">Need Reliable Medical Equipment?</h2>
          <p className="mt-3 max-w-2xl mx-auto text-white/90">Contact Infinite Biomedical Solutions today for customized healthcare equipment solutions.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90"><Link to="/contact">Request a Quote</Link></Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10 bg-transparent"><a href="https://wa.me/263786819657">WhatsApp Us</a></Button>
          </div>
        </div>
      </section>
    </>
  );
}
