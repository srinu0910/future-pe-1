import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { MapPin, Phone, Mail, Clock, AlertCircle } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Book Appointment — MediCare Plus" },
      { name: "description", content: "Book an appointment, find our clinic, or reach our care team. Open 7 days a week in Springfield, IL." },
      { property: "og:title", content: "Contact MediCare Plus" },
      { property: "og:description", content: "Book online, call us, or visit our Springfield clinic." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Request received", { description: "Our team will contact you within 1 business hour." });
      (e.target as HTMLFormElement).reset();
    }, 700);
  }

  return (
    <div>
      <section className="bg-[image:var(--gradient-soft)] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">Get in touch</span>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Book your visit in 60 seconds</h1>
          <p className="mt-6 text-lg text-muted-foreground">Fill out the form below or call us directly — we'll confirm your appointment the same day.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-5">
          <Card className="gap-6 p-8 lg:col-span-3">
            <h2 className="text-2xl font-semibold">Book an appointment</h2>
            <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" required placeholder="Jane Doe" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" type="tel" required placeholder="(555) 123-4567" />
              </div>
              <div className="grid gap-2 sm:col-span-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" required placeholder="you@example.com" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="service">Service needed</Label>
                <Input id="service" placeholder="e.g. General consultation" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="date">Preferred date</Label>
                <Input id="date" type="date" />
              </div>
              <div className="grid gap-2 sm:col-span-2">
                <Label htmlFor="message">How can we help?</Label>
                <Textarea id="message" rows={4} placeholder="Brief description of your concern (optional)" />
              </div>
              <Button type="submit" variant="hero" size="lg" disabled={submitting} className="sm:col-span-2">
                {submitting ? "Sending…" : "Request Appointment"}
              </Button>
            </form>
          </Card>

          <div className="space-y-4 lg:col-span-2">
            <Card className="gap-4 p-7">
              <h3 className="font-semibold">Visit us</h3>
              <div className="flex gap-3 text-sm"><MapPin className="h-5 w-5 shrink-0 text-primary" /><span>123 Wellness Avenue<br />Springfield, IL 62701</span></div>
              <div className="flex gap-3 text-sm"><Phone className="h-5 w-5 shrink-0 text-primary" /><a href="tel:5551234567" className="hover:text-primary">(555) 123-4567</a></div>
              <div className="flex gap-3 text-sm"><Mail className="h-5 w-5 shrink-0 text-primary" /><a href="mailto:care@medicareplus.com" className="hover:text-primary">care@medicareplus.com</a></div>
            </Card>
            <Card className="gap-3 p-7">
              <div className="flex items-center gap-2"><Clock className="h-5 w-5 text-primary" /><h3 className="font-semibold">Clinic hours</h3></div>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                <li className="flex justify-between"><span>Mon – Fri</span><span className="text-foreground">8:00 AM – 8:00 PM</span></li>
                <li className="flex justify-between"><span>Saturday</span><span className="text-foreground">9:00 AM – 5:00 PM</span></li>
                <li className="flex justify-between"><span>Sunday</span><span className="text-foreground">10:00 AM – 2:00 PM</span></li>
              </ul>
            </Card>
            <Card className="gap-3 border-destructive/30 bg-destructive/5 p-7">
              <div className="flex items-center gap-2 text-destructive"><AlertCircle className="h-5 w-5" /><h3 className="font-semibold">Emergency</h3></div>
              <p className="text-sm text-muted-foreground">24/7 on-call medical support outside clinic hours.</p>
              <a href="tel:5559112273" className="text-lg font-bold text-destructive">(555) 911-CARE</a>
            </Card>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-border/60">
          <div className="relative aspect-[16/7] w-full bg-secondary">
            <iframe
              title="MediCare Plus location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-89.6620%2C39.7900%2C-89.6280%2C39.8090&layer=mapnik"
              className="absolute inset-0 h-full w-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
