import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.jpeg"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40 mt-20">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 grid gap-8 md:grid-cols-4">
        <div>
          <img src={logo} alt="Infinite Biomedical Solutions" className="h-14 w-auto mb-3" />
          <p className="text-sm text-muted-foreground">Improving health through continuous innovation. Zimbabwe's trusted medical equipment supplier and manufacturer.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-foreground">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
            <li><Link to="/manufacturing" className="hover:text-primary">Manufacturing</Link></li>
            <li><Link to="/innovation" className="hover:text-primary">Innovation</Link></li>
            <li><Link to="/blog" className="hover:text-primary">Blog</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-foreground">Solutions</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/products" className="hover:text-primary">Products</Link></li>
            <li><Link to="/services" className="hover:text-primary">Services</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Request a Quote</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-foreground">Contact</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5 text-brand-red" /><a href="tel:+263786819657">+263 78 681 9657</a></li>
            <li className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5 text-brand-red" /><a href="mailto:infinitebiomedsolutions@gmail.com">infinitebiomedsolutions@gmail.com</a></li>
            <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-brand-red" /> Harare, Zimbabwe</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Infinite Biomedical Solutions. All rights reserved.
      </div>
    </footer>
  );
}
