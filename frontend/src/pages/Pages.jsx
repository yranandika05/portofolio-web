import React from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { site, about, skills, projects, experience, searchProjectsByCategory, mockSubmitContact } from "../mock";
import { Button } from "../components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../components/ui/tabs";
import { useToast } from "../hooks/use-toast";
import { ExternalLink, FileDown, Mail } from "lucide-react";

// Shared small components kept inside this file to limit file count
function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl font-semibold tracking-tight text-neutral-900">{title}</h2>
      {subtitle && <p className="mt-1 text-neutral-600">{subtitle}</p>}
    </div>
  );
}

function StatusBadge({ status }) {
  const variant = status === "Active" ? "default" : status === "Client-only" ? "secondary" : "outline";
  return (
    <Badge variant={variant}>{status}</Badge>
  );
}

function ProjectCard({ p }) {
  const navigate = useNavigate();
  return (
    <Card className="group overflow-hidden transition-shadow hover:shadow-md">
      <div className="aspect-[16/9] bg-neutral-100 overflow-hidden">
        <img src={p.images?.[0]} alt={`${p.title} cover`} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
      </div>
      <CardHeader className="space-y-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{p.title}</CardTitle>
          <StatusBadge status={p.status} />
        </div>
        <p className="text-sm text-neutral-600">{p.year} • {p.category}</p>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-neutral-700">{p.summary}</p>
      </CardContent>
      <CardFooter className="flex items-center gap-2">
        <Button variant="secondary" onClick={() => navigate(`/projects/${p.slug}`)}>Case study</Button>
        {p.links?.demoUrl ? (
          <Button asChild variant="default">
            <a href={p.links.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1">Demo <ExternalLink className="h-4 w-4" /></a>
          </Button>
        ) : null}
      </CardFooter>
    </Card>
  );
}

export function HomePage() {
  return (
    <main className="container mx-auto px-4 py-10">
      <section className="grid gap-8 md:grid-cols-12 md:items-center">
        <div className="md:col-span-7">
          <p className="text-sm uppercase tracking-wider text-neutral-500">{site.title}</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">Junior Full Stack Developer</h1>
          <p className="mt-4 text-neutral-700 max-w-2xl">
            Informatics B.Sc. (expected 12/2025) with hands-on experience in full-stack web development (React/Next.js, Node.js, Go) and Cypress test automation. Passionate about building efficient, reliable applications.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/projects">View Projects</Link>
            </Button>
            <Button asChild variant="secondary">
              <a href={site.links.cvUrl} download>Download CV</a>
            </Button>
            <Button asChild variant="outline">
              <Link to="/contact" className="inline-flex items-center gap-2">Contact Me <Mail className="h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
        <div className="md:col-span-5">
          <div className="aspect-square bg-neutral-100 flex items-center justify-center overflow-hidden rounded-full">
            <img
                src="/images/Profile_pic.jpg"
                alt="Portrait of Yohanes Ranandika Kirana"
                className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mt-12">
        <SectionTitle title="Featured projects" subtitle="A few recent works"/>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map(p => (
              <ProjectCard key={p.slug} p={p} />
          ))}
        </div>
      </section>
    </main>
  );
}

export function AboutPage() {
  return (
    <main className="container mx-auto px-4 py-10">
      <SectionTitle title="About" />
      <div className="grid gap-8 md:grid-cols-2">
        <p className="text-neutral-700 leading-relaxed">{about.summary}</p>
        <div>
          <h3 className="text-lg font-semibold mb-3">Skills</h3>
          <div className="space-y-5">
            {skills.map((s) => (
              <div key={s.group}>
                <p className="text-sm text-neutral-500 mb-2">{s.group}</p>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((i) => (
                    <Badge key={i} variant="secondary" className="rounded-full">{i}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

export function ProjectsPage() {
  const categories = ["All", "Frontend", "Backend", "Full-stack"];
  const [active, setActive] = React.useState("All");
  const filtered = searchProjectsByCategory(active);
  return (
    <main className="container mx-auto px-4 py-10">
      <SectionTitle title="Projects" subtitle="Browse by category" />
      <Tabs value={active} onValueChange={setActive} className="w-full">
        <TabsList>
          {categories.map((c) => (
            <TabsTrigger key={c} value={c}>{c}</TabsTrigger>
          ))}
        </TabsList>
        {categories.map((c) => (
          <TabsContent key={c} value={c} className="mt-6">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {searchProjectsByCategory(c).map((p) => (
                <ProjectCard key={p.slug} p={p} />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </main>
  );
}

export function ProjectDetailPage() {
  const { slug } = useParams();
  const p = projects.find((x) => x.slug === slug);
  if (!p) {
    return (
      <main className="container mx-auto px-4 py-10">
        <p className="text-neutral-700">Project not found.</p>
      </main>
    );
  }
  return (
    <main className="container mx-auto px-4 py-10 space-y-8">
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight">{p.title}</h1>
          <StatusBadge status={p.status} />
        </div>
        <p className="text-neutral-600">{p.year} • {p.category}</p>
      </div>
      <div className="rounded-2xl overflow-hidden bg-neutral-100">
        <img src={p.images?.[0]} alt={`${p.title} preview`} className="w-full h-auto" />
      </div>
      <section>
        <SectionTitle title="Summary" />
        <p className="text-neutral-700">{p.summary}</p>
      </section>
      <section>
        <SectionTitle title="Tech stack" />
        <div className="flex flex-wrap gap-2">
          {p.techStack.map((t) => (
            <Badge key={t} variant="secondary" className="rounded-full">{t}</Badge>
          ))}
        </div>
      </section>
      <section className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <SectionTitle title="Responsibilities" />
          <ul className="list-disc pl-5 space-y-2 text-neutral-700">
            {p.responsibilities.map((r, i) => <li key={i}>{r}</li>)}
          </ul>
        </div>
        <div className="md:col-span-1">
          <SectionTitle title="Key challenges" />
          <ul className="list-disc pl-5 space-y-2 text-neutral-700">
            {p.keyChallenges.map((r, i) => <li key={i}>{r}</li>)}
          </ul>
        </div>
        <div className="md:col-span-1">
          <SectionTitle title="What I learned" />
          <ul className="list-disc pl-5 space-y-2 text-neutral-700">
            {p.whatILearned.map((r, i) => <li key={i}>{r}</li>)}
          </ul>
        </div>
      </section>
      <div className="flex flex-wrap gap-3">
        {p.links?.repoUrl ? (
          <Button asChild variant="outline">
            <a href={p.links.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2">Repository <ExternalLink className="h-4 w-4" /></a>
          </Button>
        ) : null}
        {p.links?.demoUrl ? (
          <Button asChild>
            <a href={p.links.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2">Live Demo <ExternalLink className="h-4 w-4" /></a>
          </Button>
        ) : null}
      </div>
    </main>
  );
}

export function ExperiencePage() {
  return (
    <main className="container mx-auto px-4 py-10 space-y-10">
      <section>
        <SectionTitle title="Experience" />
        <div className="space-y-6">
          {experience.roles.map((r, idx) => (
            <Card key={idx}>
              <CardHeader>
                <CardTitle className="flex flex-wrap items-center gap-2">
                  <span>{r.title}</span>
                  <span className="text-neutral-500 font-normal">— {r.org}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-neutral-600 mb-3">{r.period}</p>
                <ul className="list-disc pl-5 space-y-2 text-neutral-700">
                  {r.bullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      <section>
        <SectionTitle title="Education" />
        <div className="space-y-4">
          {experience.education.map((e, idx) => (
            <div key={idx} className="border rounded-xl p-4">
              <div className="flex flex-wrap items-center gap-2 justify-between">
                <p className="font-medium">{e.name}</p>
                <p className="text-sm text-neutral-600">{e.period}</p>
              </div>
              {e.details && <p className="mt-2 text-neutral-700">{e.details}</p>}
            </div>
          ))}
        </div>
      </section>
      <section>
        <SectionTitle title="Certifications" />
        <ul className="list-disc pl-5 space-y-2 text-neutral-700">
          {experience.certifications.map((c, i) => <li key={i}>{c}</li>)}
        </ul>
      </section>
    </main>
  );
}

export function ContactPage() {
  const { toast } = useToast();
  const [form, setForm] = React.useState({ name: "", email: "", message: "", honeypot: "" });
  const [state, setState] = React.useState("idle");

  async function onSubmit(e) {
    e.preventDefault();
    if (form.honeypot) return; // bot caught
    if (!form.name || !form.email || !form.message) {
      toast({ title: "Please fill all fields", description: "Name, email, and message are required" });
      return;
    }
    setState("sending");
    const payload = { name: form.name, email: form.email, message: form.message };
    const API = `${process.env.REACT_APP_BACKEND_URL}/api/contact`;
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setState("sent");
        setForm({ name: "", email: "", message: "", honeypot: "" });
        toast({ title: "Thanks!", description: "Thanks! I’ll get back to you soon." });
      } else if (res.status === 503) {
        // backend not configured yet – fallback to mock to preserve UX
        const r = await mockSubmitContact(payload);
        if (r?.ok) {
          setState("sent");
          setForm({ name: "", email: "", message: "", honeypot: "" });
          toast({ title: "Email not configured yet", description: "Saved locally for now. I’ll enable email once SMTP is configured." });
        } else {
          throw new Error("Mock failed");
        }
      } else if (res.status === 429) {
        toast({ title: "You’re going too fast", description: "Please wait a minute and try again." });
        setState("error");
      } else if (res.status === 422) {
        const j = await res.json().catch(() => ({}));
        toast({ title: "Validation error", description: j?.detail || "Please check your inputs." });
        setState("error");
      } else {
        throw new Error("Unknown error");
      }
    } catch (err) {
      // network or unexpected error => fallback to mock for now
      try {
        const r = await mockSubmitContact(payload);
        if (r?.ok) {
          setState("sent");
          setForm({ name: "", email: "", message: "", honeypot: "" });
          toast({ title: "Temporary fallback", description: "Saved locally due to network issue." });
        } else {
          setState("error");
          toast({ title: "Something went wrong", description: "Please try again in a moment." });
        }
      } catch (e2) {
        setState("error");
        toast({ title: "Something went wrong", description: "Please try again in a moment." });
      }
    } finally {
      setTimeout(() => setState("idle"), 1500);
    }
  }

  return (
    <main className="container mx-auto px-4 py-10">
      <SectionTitle title="Contact me — let’s move forward together" />
      <form onSubmit={onSubmit} className="max-w-xl space-y-4" aria-label="Contact form">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-neutral-800">Name</label>
          <Input id="name" name="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" required />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-neutral-800">Email</label>
          <Input id="email" name="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" required />
        </div>
        {/* Honeypot */}
        <input type="text" name="company" value={form.honeypot} onChange={(e) => setForm({ ...form, honeypot: e.target.value })} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-neutral-800">Message</label>
          <Textarea id="message" name="message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="What would you like to build together?" rows={6} required />
        </div>
        <div className="flex items-center gap-3">
          <Button type="submit" disabled={state === "sending"}>
            {state === "sending" ? "Sending…" : state === "sent" ? "Sent" : "Send message"}
          </Button>
          <Button asChild variant="secondary">
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2"><Mail className="h-4 w-4" /> Email instead</a>
          </Button>
        </div>
        <p className="text-xs text-neutral-500">If the backend email isn’t configured yet, the message will be stored locally as a temporary fallback.</p>
      </form>
    </main>
  );
}

