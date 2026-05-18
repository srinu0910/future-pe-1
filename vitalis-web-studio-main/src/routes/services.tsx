import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Stethoscope, Activity, ScanLine, ShieldCheck, Baby, ArrowRight, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — MediCare Plus" },
      { name: "description", content: "Explore the full range of healthcare services at MediCare Plus: consultations, physiotherapy, diagnostics, preventive checkups, and family care." },
      { property: "og:title", content: "Our Services — MediCare Plus" },
      { property: "og:description", content: "Comprehensive multispeciality healthcare under one roof." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const services = [
  { icon: Stethoscope, title: "General Consultation", desc: "Expert primary care for everyday concerns, chronic conditions, and ongoing wellness — with doctors who actually have time to listen.", points: ["Acute illness & injury", "Chronic disease management", "Health counseling"] },
  { icon: Activity, title: "Physiotherapy", desc: "Personalized rehab and pain-management programs led by certified physiotherapists in our fully-equipped studio.", points: ["Sports & injury rehab", "Post-surgery recovery", "Chronic pain management"] },
  { icon: ScanLine, title: "Diagnostic Services", desc: "On-site lab tests, imaging, and reports — accurate results with faster turnaround so you can get answers sooner.", points: ["Blood work & pathology", "ECG & ultrasound", "X-ray & imaging"] },
  { icon: ShieldCheck, title: "Preventive Health Checkups", desc: "Tailored screening packages designed to catch issues early — for executives, seniors, women, and families.", points: ["Annual wellness packages", "Cardiac screening", "Cancer screening"] },
  { icon: Baby, title: "Child & Family Care", desc: "Gentle pediatric care, immunizations, and family wellness — with a child-friendly space designed to ease anxiety.", points: ["Vaccinations & immunizations", "Growth & development", "Family medicine"] },
];

function ServicesPage() {
  return (
    <div>
      <section className="bg-[image:var(--gradient-soft)] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">Our services</span>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Everything your family needs, under one roof</h1>
          <p className="mt-6 text-lg text-muted-foreground">From a routine sore throat to ongoing chronic care, our specialists are here for every chapter of your health.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <Card key={s.title} className="gap-5 p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <s.icon className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
              <ul className="space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary" />{p}
                  </li>
                ))}
              </ul>
              <Button asChild variant="outline" className="w-fit">
                <Link to="/contact">Book this service <ArrowRight className="h-4 w-4" /></Link>
              </Button>
            </Card>
          ))}
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-3xl bg-[image:var(--gradient-hero)] p-10 text-center text-primary-foreground shadow-[var(--shadow-soft)] sm:p-14">
          <h2 className="text-3xl font-bold sm:text-4xl">Not sure which service you need?</h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/90">Call us — our care coordinators will help you find the right specialist in minutes.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="bg-background text-foreground hover:bg-background/90"><Link to="/contact">Book Appointment</Link></Button>
          </div>
        </div>
      </section>
    </div>
  );
}
