import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Target, Eye, Heart, ShieldCheck } from "lucide-react";
import teamImg from "@/assets/team.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — MediCare Plus" },
      { name: "description", content: "Meet the doctors and team behind MediCare Plus — Springfield's trusted multispeciality clinic, caring for families since 2008." },
      { property: "og:title", content: "About MediCare Plus" },
      { property: "og:description", content: "Caring for Springfield families since 2008." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const team = [
  { name: "Dr. Anita Sharma", role: "Chief Physician · Internal Medicine", years: "20+ yrs" },
  { name: "Dr. Marcus Chen", role: "Pediatrics & Family Medicine", years: "15+ yrs" },
  { name: "Dr. Elena Rivera", role: "Physiotherapy & Rehabilitation", years: "12+ yrs" },
];

function AboutPage() {
  return (
    <div>
      <section className="bg-[image:var(--gradient-soft)] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">About us</span>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Care that puts people first</h1>
          <p className="mt-6 text-lg text-muted-foreground">
            For over 15 years, MediCare Plus has been the clinic Springfield families turn to first.
            We blend experienced doctors, modern technology, and a warm, unhurried bedside manner —
            because great healthcare should feel personal.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <img src={teamImg} alt="MediCare Plus medical team" width={1400} height={1000} loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-[var(--shadow-soft)]" />
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">A clinic built on trust</h2>
            <p className="mt-4 text-muted-foreground">
              Founded in 2008 by a small team of family physicians, MediCare Plus has grown into a full
              multispeciality center — but our promise hasn't changed: every patient is heard, every
              treatment is explained, and no question is too small.
            </p>
            <div className="mt-8 space-y-5">
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Target className="h-5 w-5" /></div>
                <div>
                  <h3 className="font-semibold">Our Mission</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Deliver accessible, compassionate healthcare that helps our community live healthier, longer lives.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Eye className="h-5 w-5" /></div>
                <div>
                  <h3 className="font-semibold">Our Vision</h3>
                  <p className="mt-1 text-sm text-muted-foreground">To be the most trusted neighborhood clinic — where every visit feels like care from a friend who happens to be a doctor.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Why patients trust us</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              { icon: Heart, title: "Unhurried visits", desc: "We schedule fewer patients per hour so you're never rushed." },
              { icon: ShieldCheck, title: "Transparent pricing", desc: "Know costs upfront — no surprise bills, ever." },
              { icon: Target, title: "Continuity of care", desc: "See the same doctor every visit. Real relationships, real outcomes." },
            ].map((f) => (
              <Card key={f.title} className="gap-3 p-7 text-center items-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary"><f.icon className="h-6 w-6" /></div>
                <h3 className="font-semibold">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Meet the team</h2>
          <p className="mt-4 text-muted-foreground">Experienced specialists who put your wellbeing first.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {team.map((d) => (
            <Card key={d.name} className="gap-2 p-7">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[image:var(--gradient-hero)] text-xl font-bold text-primary-foreground">
                {d.name.split(" ").slice(-1)[0][0]}
              </div>
              <h3 className="mt-2 font-semibold">{d.name}</h3>
              <p className="text-sm text-muted-foreground">{d.role}</p>
              <p className="text-xs font-medium text-primary">{d.years} experience</p>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild variant="hero" size="lg"><Link to="/contact">Book an appointment</Link></Button>
        </div>
      </section>
    </div>
  );
}
