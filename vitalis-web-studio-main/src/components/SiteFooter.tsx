import { Link } from "@tanstack/react-router";
import { Heart, Facebook, Instagram, Twitter, Linkedin, MapPin, Phone, Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Heart className="h-5 w-5" fill="currentColor" />
              </div>
              <span className="text-base font-bold text-foreground">MediCare Plus</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Compassionate, expert healthcare for your whole family — close to home, when you need it most.
            </p>
            <div className="mt-5 flex gap-3">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" aria-label="social" className="flex h-9 w-9 items-center justify-center rounded-full bg-background text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground">Quick Links</h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-foreground">Home</Link></li>
              <li><Link to="/about" className="hover:text-foreground">About Us</Link></li>
              <li><Link to="/services" className="hover:text-foreground">Services</Link></li>
              <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground">Services</h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>General Consultation</li>
              <li>Physiotherapy</li>
              <li>Diagnostic Services</li>
              <li>Preventive Health Checkups</li>
              <li>Child & Family Care</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground">Get in Touch</h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-3"><MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" />123 Wellness Ave,<br />Springfield, IL 62701</li>
              <li className="flex gap-3"><Phone className="h-4 w-4 mt-0.5 text-primary shrink-0" />(555) 123-4567</li>
              <li className="flex gap-3"><Mail className="h-4 w-4 mt-0.5 text-primary shrink-0" />care@medicareplus.com</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} MediCare Plus Clinic. All rights reserved.</p>
          <p>Trusted by 25,000+ families in Springfield since 2008.</p>
        </div>
      </div>
    </footer>
  );
}
