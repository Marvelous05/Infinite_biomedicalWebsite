import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import logo from "@/assets/logo.jpeg";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/services", label: "Services" },
  { to: "/manufacturing", label: "Manufacturing" },
  { to: "/innovation", label: "Innovation" },
  // { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Infinite Biomedical Solutions logo" className="h-12 w-auto" />
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="text-sm font-bold text-brand-red tracking-wide">INFINITE BIOMEDICAL</span>
            <span className="text-[10px] uppercase tracking-widest text-brand-blue">Solutions Zimbabwe</span>
          </div>
        </Link>
        <nav className="hidden lg:flex items-center gap-6">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              activeProps={{ className: "text-primary font-semibold" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-2">
          <a href="tel:+263786819657" className="flex items-center gap-1.5 text-sm font-medium text-foreground/80 hover:text-primary">
            <Phone className="h-4 w-4" /> +263 78 681 9657
          </a>
          <Button asChild variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link to="/contact">Request a Quote</Link>
          </Button>
        </div>
        <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav className="mx-auto flex max-w-7xl flex-col px-4 py-3">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-2 text-sm font-medium text-foreground/80 hover:text-primary"
                activeProps={{ className: "text-primary font-semibold" }}
              >
                {l.label}
              </Link>
            ))}
            <Button asChild className="mt-3 bg-accent hover:bg-accent/90">
              <Link to="/contact" onClick={() => setOpen(false)}>Request a Quote</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
