import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Stethoscope, Activity, ScanLine, ShieldCheck, Baby,
  Clock, Users, Award, Sparkles, HeartHandshake, Smile,
  Star, Phone, ArrowRight, CheckCircle2,
} from "lucide-react";
import heroImg from "@/assets/hero-clinic.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MediCare Plus — Trusted Multispeciality Clinic in Springfield" },
      { name: "description", content: "Book same-day appointments with experienced doctors at MediCare Plus. General consultation, physiotherapy, diagnostics & family care." },
      { property: "og:title", content: "MediCare Plus — Trusted Multispeciality Clinic" },
      { property: "og:description", content: "Same-day appointments. Experienced doctors. Modern care for your whole family." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const services = [
  { icon: Stethoscope, title: "General Consultation", desc: "Expert primary care for everyday concerns, chronic conditions, and ongoing wellness." },
  { icon: Activity, title: "Physiotherapy", desc: "Personalized rehab and pain-management programs led by certified physiotherapists." },
  { icon: ScanLine, title: "Diagnostic Services", desc: "On-site lab tests, imaging, and reports — accurate results, faster turnaround." },
  { icon: ShieldCheck, title: "Preventive Health Checkups", desc: "Tailored health screening packages to catch issues early and stay ahead." },
  { icon: Baby, title: "Child & Family Care", desc: "Gentle pediatric care, vaccinations, and family wellness — all under one roof." },
];

const features = [
  { icon: Award, title: "Experienced Doctors", desc: "Board-certified specialists with 15+ years of clinical practice." },
  { icon: Clock, title: "Same-Day Appointments", desc: "Get seen the same day — no long waits, no runaround." },
  { icon: HeartHandshake, title: "Affordable Care", desc: "Transparent pricing and packages designed for every family." },
  { icon: Sparkles, title: "Modern Equipment", desc: "State-of-the-art diagnostics and treatment technology." },
  { icon: Users, title: "Personalized Treatment", desc: "Care plans built around you — not a one-size-fits-all template." },
  { icon: Smile, title: "Friendly Staff", desc: "A warm, welcoming team that treats you like family from day one." },
];

const testimonials = [
  { name: "Sarah M.", role: "Patient since 2019", rating: 5, text: "The doctors at MediCare Plus actually listen. I never feel rushed, and the same-day appointments have been a lifesaver for my kids." },
  { name: "James R.", role: "Patient since 2021", rating: 5, text: "After my back injury, their physiotherapy team got me back on my feet faster than I imagined. Genuinely caring professionals." },
  { name: "Priya K.", role: "Patient since 2018", rating: 5, text: "Three generations of my family come here. From my parents' checkups to my newborn's vaccinations — they handle everything beautifully." },
];

function HomePage() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[image:var(--gradient-soft)]" />
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:py-24 lg:px-8">
          <div className="flex flex-col justify-center">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Accepting new patients
            </span>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Quality healthcare,<br />
              <span className="bg-[image:var(--gradient-hero)] bg-clip-text text-transparent">close to home.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              From routine checkups to specialist care, MediCare Plus brings together experienced doctors, modern diagnostics, and a team that truly listens — all under one roof.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="hero" size="xl">
                <Link to="/contact">Book Appointment <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="outline" size="xl">
                <a href="tel:5551234567"><Phone className="h-4 w-4" /> (555) 123-4567</a>
              </Button>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-border/60 pt-8">
              {[
                { v: "25K+", l: "Patients served" },
                { v: "15+", l: "Years of care" },
                { v: "4.9★", l: "Avg. rating" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-2xl font-bold text-foreground sm:text-3xl">{s.v}</div>
                  <div className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-[image:var(--gradient-hero)] opacity-20 blur-2xl" />
            <img
              src={heroImg}
              alt="Smiling doctor in a modern clinic"
              width={1600}
              height={1100}
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-[var(--shadow-soft)]"
            />
            <Card className="absolute -bottom-6 -left-4 hidden gap-2 p-4 sm:flex sm:flex-row sm:items-center sm:gap-3 lg:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/30 text-primary">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div className="text-left">
                <div className="text-sm font-semibold">Same-day visits</div>
                <div className="text-xs text-muted-foreground">Book before 5pm</div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Comprehensive care for every stage of life</h2>
          <p className="mt-4 text-muted-foreground">From your first checkup to specialized treatments, our services are designed to keep you and your family thriving.</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Card key={s.title} className="group relative gap-4 p-7 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-card)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
              <Link to="/services" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:gap-2 transition-all">
                Learn more <ArrowRight className="h-4 w-4" />
              </Link>
            </Card>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-secondary/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Why MediCare Plus</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Healthcare built around you</h2>
            <p className="mt-4 text-muted-foreground">We've reimagined what a neighborhood clinic should feel like — warmer, faster, and focused on what matters: you.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="flex gap-4 rounded-2xl bg-background p-6 shadow-[var(--shadow-card)]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/30 text-primary">
                  <f.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">{f.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Trusted by families across Springfield</h2>
          <p className="mt-4 text-muted-foreground">Real stories from real patients who chose us for their care.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.name} className="gap-4 p-7">
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-foreground/90">"{t.text}"</p>
              <div className="mt-2 border-t border-border/60 pt-4">
                <div className="font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[image:var(--gradient-hero)] p-10 text-primary-foreground shadow-[var(--shadow-soft)] sm:p-14">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to feel better, faster?</h2>
              <p className="mt-4 max-w-lg text-primary-foreground/90">Book your appointment online in under 60 seconds, or call us directly. Walk-ins welcome.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="lg" className="bg-background text-foreground hover:bg-background/90">
                  <Link to="/contact">Book Online</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                  <a href="tel:5551234567"><Phone className="h-4 w-4" />(555) 123-4567</a>
                </Button>
              </div>
            </div>
            <div className="rounded-2xl bg-background/10 p-6 backdrop-blur-sm">
              <div className="text-xs uppercase tracking-widest text-primary-foreground/70">Emergency line</div>
              <div className="mt-1 text-2xl font-bold">(555) 911-CARE</div>
              <p className="mt-3 text-sm text-primary-foreground/80">For urgent medical concerns outside clinic hours, our on-call team is available 24/7.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
