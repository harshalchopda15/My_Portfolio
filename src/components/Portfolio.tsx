import { motion, AnimatePresence } from "framer-motion";
import { useState, lazy, Suspense } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ArrowRight,
  Trophy,
  GraduationCap,
  ChevronDown,
  ExternalLink,
  Send,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { z } from "zod";
import { skillGroups, projects, achievements, education, type Project } from "../data";

const ParticleNetwork = lazy(() =>
  import("@/components/ParticleNetwork").then((m) => ({ default: m.ParticleNetwork })),
);

/* -------------------- Helpers -------------------- */

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.06, ease: [0.22, 0.61, 0.36, 1] as [number, number, number, number] },
  }),
};

function SectionHeader({
  index,
  kicker,
  title,
}: {
  index: string;
  kicker: string;
  title: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className="mb-12 flex flex-col gap-2"
    >
      <motion.span
        variants={fadeUp}
        className="font-mono-tech text-xs text-electric tracking-widest"
      >
        {index} / {kicker}
      </motion.span>
      <motion.h2
        variants={fadeUp}
        custom={1}
        className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight"
      >
        {title}
      </motion.h2>
      <motion.div
        variants={fadeUp}
        custom={2}
        className="h-px w-24 bg-gradient-to-r from-[var(--electric)] to-transparent"
      />
    </motion.div>
  );
}

/* -------------------- Sections -------------------- */

function Nav() {
  const items = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "achievements", label: "Achievements" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ];
  return (
    <header className="fixed top-0 inset-x-0 z-40">
      <div className="mx-auto mt-4 max-w-6xl px-4">
        <div className="glass flex items-center justify-between rounded-full px-4 py-2.5">
          <a href="#top" className="font-mono-tech text-sm">
            <span className="ml-1 inline-block h-2 w-2 rounded-full animate-pulse bg-[var(--cyber)]" />
            <span className="text-electric"></span> _harshal_chopda
          </a>
          <nav className="hidden md:flex items-center gap-1">
            {items.map((it) => (
              <a
                key={it.id}
                href={`#${it.id}`}
                className="rounded-full px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
              >
                {it.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="font-mono-tech text-xs rounded-full border border-[var(--electric)]/40 px-3 py-1.5 text-electric hover:bg-[var(--electric)]/10 transition-colors"
          >
            get in touch
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40" aria-hidden />
      <div className="absolute inset-0 -z-0">
        <Suspense fallback={null}>
          <ParticleNetwork />
        </Suspense>
      </div>
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-mono-tech text-xs text-cyber mb-6 inline-flex items-center gap-2"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--cyber)] animate-pulse" />
          available for opportunities
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.05]"
        >
          Harshal Nikesh
          <br />
          <span className="bg-gradient-to-r from-[var(--electric)] via-[var(--electric)] to-[var(--cyber)] bg-clip-text text-transparent">
            Chopda
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-6 max-w-2xl text-base sm:text-lg text-muted-foreground"
        >
          Computer Science undergraduate with practical experience in machine learning,
          computer vision, robotics, embedded systems and full stack development.
          I work with{" "}
          <span className="font-mono-tech text-foreground">YOLOv8</span>,{" "}
          <span className="font-mono-tech text-foreground">ROS2</span>,{" "}
          <span className="font-mono-tech text-foreground">OpenCV</span>,{" "}
          <span className="font-mono-tech text-foreground">C++</span> and{" "}
          <span className="font-mono-tech text-foreground">Python</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <Button asChild size="lg" variant="electric">
            <a href="#projects">
              View Projects <ArrowRight className="ml-1 h-4 w-4" />
            </a>
          </Button>
          <Button asChild size="lg" variant="cyberOutline">
            <a href="#achievements">
              View Achievements <Trophy className="ml-1 h-4 w-4" />
            </a>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono-tech text-[10px] text-muted-foreground flex flex-col items-center gap-2"
        >
          scroll
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  const stats = [
    { k: "B.Tech IT", v: "2023 – Present" },
    { k: "CGPA", v: "8.25" },
    { k: "Focus", v: "AI / CV / Robotics" },
    { k: "Stack", v: "Python · C++ · ROS2" },
  ];
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader index="01" kicker="about" title="A few things about me" />
        <div className="grid gap-10 md:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-3 space-y-5 text-base sm:text-lg text-muted-foreground leading-relaxed"
          >
            <p>
              I'm a B.Tech Information Technology student interested in AI-powered systems,
              computer vision, autonomous systems, embedded development and software
              engineering.
            </p>
            <p>
              My focus is on building complete systems — from development through
              testing and integration. I enjoy the part of engineering where a model,
              a controller and a physical device all have to agree with each other to
              do something useful.
            </p>
            <p>
              Most of my recent work sits at the intersection of vision models,
              real-time systems and embedded hardware, with the supporting web and
              backend code to make them usable.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-2 grid grid-cols-2 gap-3 content-start"
          >
            {stats.map((s) => (
              <div
                key={s.k}
                className="glass rounded-lg p-4"
              >
                <div className="font-mono-tech text-[10px] uppercase tracking-widest text-muted-foreground">
                  {s.k}
                </div>
                <div className="mt-1 text-sm font-medium">{s.v}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader index="02" kicker="skills" title="Tools I work with" />
        <div className="grid grid-cols-1 md:grid-cols-4 md:auto-rows-[1fr] gap-4">
          {skillGroups.map((g, i) => {
            const Icon = g.icon;
            const accent = g.accent === "cyber" ? "text-cyber" : "text-electric";
            return (
              <motion.div
                key={g.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className={`glass rounded-2xl p-6 group hover:border-[var(--electric)]/50 transition-colors ${g.span}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`rounded-md border border-border/70 bg-background/40 p-2 ${accent}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-semibold">{g.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <span
                      key={it}
                      className="font-mono-tech text-xs rounded-md border border-border bg-background/40 px-2 py-1 text-muted-foreground group-hover:text-foreground transition-colors"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p, idx }: { p: Project; idx: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: idx * 0.07 }}
      className="glass rounded-2xl overflow-hidden"
    >
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left p-6 sm:p-8 flex flex-col gap-4 hover:bg-white/[0.02] transition-colors"
        aria-expanded={open}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-cyber mb-2">
              {p.type}
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight">{p.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground max-w-2xl">{p.tagline}</p>
          </div>
          <motion.div
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="text-electric shrink-0"
          >
            <ChevronDown className="h-5 w-5" />
          </motion.div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {p.tech.map((t) => (
            <span
              key={t}
              className="font-mono-tech text-[11px] rounded border border-border/70 bg-background/30 px-1.5 py-0.5 text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
            className="overflow-hidden border-t border-border"
          >
            <div className="p-6 sm:p-8 grid gap-6 md:grid-cols-2">
              <Block label="Overview" body={p.overview} />
              <Block label="Technologies" list={p.tech} />
              <Block label="My Contribution" list={p.myContribution} />
              {p.teamContribution && <Block label="Team Contribution" list={p.teamContribution} />}
              <Block label="Technical Highlights" list={p.highlights} />
              <Block label="Challenges" list={p.challenges} />
              {p.extra?.map((e) => (
                <Block key={e.label} label={e.label} body={e.body} />
              ))}
              <div className="md:col-span-2 flex flex-wrap gap-3 pt-2">
                {p.links?.github && (
                  <a
                    href={p.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-background/40 px-3 py-2 text-sm font-mono-tech hover:border-[var(--electric)]/60 hover:text-electric transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    GitHub Repository
                  </a>
                )}
                {p.links?.demo && (
                  <a
                    href={p.links.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-background/40 px-3 py-2 text-sm font-mono-tech hover:border-[var(--cyber)]/60 hover:text-cyber transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Project Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function Block({
  label,
  body,
  list,
}: {
  label: string;
  body?: string;
  list?: string[];
}) {
  return (
    <div>
      <div className="font-mono-tech text-[10px] uppercase tracking-widest text-electric mb-2">
        {label}
      </div>
      {body && <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>}
      {list && (
        <ul className="space-y-1.5">
          {list.map((it) => (
            <li key={it} className="text-sm text-muted-foreground flex gap-2">
              <span className="text-cyber mt-1">▹</span>
              <span>{it}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader index="03" kicker="projects" title="Projects" />
        <div className="grid gap-5">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} p={p} idx={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section id="achievements" className="relative py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader index="04" kicker="achievements" title="Achievements" />
        <div className="relative pl-6 md:pl-10">
          <div className="absolute left-1.5 md:left-3 top-2 bottom-2 w-px bg-gradient-to-b from-[var(--electric)] via-[var(--cyber)] to-transparent" />
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="relative pb-10"
            >
              <span className="absolute -left-[18px] md:-left-[26px] top-2 h-3 w-3 rounded-full bg-[var(--electric)] shadow-[0_0_0_4px_oklch(0.72_0.18_240_/_0.2)]" />
              <div className="glass rounded-xl p-6">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-mono-tech text-xs text-cyber">{a.year}</span>
                  <h3 className="text-xl font-semibold">{a.title}</h3>
                </div>
                <div className="mt-1 font-mono-tech text-xs text-muted-foreground">
                  Role: {a.role}
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{a.description}</p>
                <div className="mt-4 grid sm:grid-cols-2 gap-2">
                  {a.results.map((r) => (
                    <div
                      key={r}
                      className="font-mono-tech text-xs rounded-md border border-border bg-background/40 px-3 py-2 flex items-center gap-2"
                    >
                      <Trophy className="h-3.5 w-3.5 text-electric" />
                      {r}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="relative py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader index="05" kicker="education" title="Education" />
        <div className="relative pl-6 md:pl-10">
          <div className="absolute left-1.5 md:left-3 top-2 bottom-2 w-px bg-gradient-to-b from-[var(--cyber)] via-[var(--electric)] to-transparent" />
          {education.map((e, i) => (
            <motion.div
              key={e.school}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="relative pb-8"
            >
              <span className="absolute -left-[18px] md:-left-[26px] top-2 h-3 w-3 rounded-full bg-[var(--cyber)] shadow-[0_0_0_4px_oklch(0.85_0.21_145_/_0.18)]" />
              <div className="glass rounded-xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-electric" />
                    <h3 className="font-semibold">{e.school}</h3>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{e.degree}</p>
                </div>
                <div className="flex flex-col sm:items-end">
                  <span className="font-mono-tech text-xs text-cyber">{e.detail}</span>
                  {e.period && (
                    <span className="font-mono-tech text-[11px] text-muted-foreground">
                      {e.period}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  subject: z.string().trim().min(1, "Subject is required").max(150),
  message: z.string().trim().min(1, "Please write a message").max(1000),
});

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    
    if (!result.success) {
      // ... keep your existing error handling ...
      return;
    }
    
    setErrors({});
    
    // Send the data to your email via Web3Forms API
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "0d76ab22-ab11-45f5-9ec2-eebed8799dce", 
          ...form
        }),
      });

      if (response.ok) {
        setSubmitted(true);
      }
    } catch (error) {
      console.error("Form submission failed", error);
    }
  };

  const contacts = [
    {
      icon: Mail,
      label: "Email",
      value: "harshalchopda15@gmail.com",
      href: "mailto:harshalchopda15@gmail.com",
    },
    { icon: Phone, label: "Phone", value: "+91-7249378489", href: "tel:+917249378489" },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/harshal-chopda-150705-hc",
      href: "https://linkedin.com/in/harshal-chopda-150705-hc",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/harshalchopda15",
      href: "https://github.com/harshalchopda15",
    },
  ];

  return (
    <section id="contact" className="relative py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader index="06" kicker="contact" title="Let's get in touch" />
        <div className="grid gap-8 md:grid-cols-5">
          <div className="md:col-span-2 space-y-3">
            {contacts.map((c) => {
              const Icon = c.icon;
              return (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="glass group flex items-center gap-3 rounded-xl p-4 hover:border-[var(--electric)]/60 transition-colors"
                >
                  <div className="rounded-md border border-border bg-background/40 p-2 text-electric group-hover:text-cyber transition-colors">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono-tech text-[10px] uppercase tracking-widest text-muted-foreground">
                      {c.label}
                    </div>
                    <div className="text-sm truncate">{c.value}</div>
                  </div>
                </a>
              );
            })}
          </div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-3 glass rounded-2xl p-6 sm:p-8"
            noValidate
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center py-14"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 14 }}
                    className="rounded-full border border-[var(--cyber)]/40 bg-[var(--cyber)]/10 p-4 text-cyber mb-4"
                  >
                    <CheckCircle2 className="h-8 w-8" />
                  </motion.div>
                  <h3 className="text-xl font-semibold">Message ready to send</h3>
                  <p className="mt-2 text-sm text-muted-foreground max-w-sm">
                    Thanks, {form.name}. Your message has been captured. I'll get back to
                    you at {form.email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: "", email: "", subject: "", message: "" });
                    }}
                    className="mt-6 font-mono-tech text-xs text-electric hover:underline"
                  >
                    send another →
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid gap-4"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="Name"
                      id="name"
                      value={form.name}
                      onChange={(v) => setForm({ ...form, name: v })}
                      error={errors.name}
                    />
                    <Field
                      label="Email"
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(v) => setForm({ ...form, email: v })}
                      error={errors.email}
                    />
                  </div>
                  <Field
                    label="Subject"
                    id="subject"
                    value={form.subject}
                    onChange={(v) => setForm({ ...form, subject: v })}
                    error={errors.subject}
                  />
                  <div>
                    <Label
                      htmlFor="message"
                      className="font-mono-tech text-[11px] uppercase tracking-widest text-muted-foreground"
                    >
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="mt-1.5 bg-background/40 border-border focus-visible:border-[var(--electric)]/60"
                      maxLength={1000}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-destructive">{errors.message}</p>
                    )}
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <span className="font-mono-tech text-[11px] text-muted-foreground">
                      {form.message.length}/1000
                    </span>
                    <Button type="submit" variant="electric">
                      Send message <Send className="ml-1 h-4 w-4" />
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  id,
  value,
  onChange,
  type = "text",
  error,
}: {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  error?: string;
}) {
  return (
    <div>
      <Label
        htmlFor={id}
        className="font-mono-tech text-[11px] uppercase tracking-widest text-muted-foreground"
      >
        {label}
      </Label>
      <Input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 bg-background/40 border-border focus-visible:border-[var(--electric)]/60"
        maxLength={255}
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 py-10">
      <div className="mx-auto max-w-6xl px-4 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono-tech text-xs text-muted-foreground">
        <span>
          © {new Date().getFullYear()} Harshal Nikesh Chopda — built with care.
        </span>
        <span className="flex items-center gap-3">
          <a href="https://github.com/harshalchopda15" className="hover:text-electric">GitHub</a>
          <a href="https://linkedin.com/in/harshal-chopda-150705-hc" className="hover:text-electric">LinkedIn</a>
          <a href="mailto:harshalchopda15@gmail.com" className="hover:text-electric">Email</a>
        </span>
      </div>
    </footer>
  );
}

/* -------------------- Page -------------------- */

export function Portfolio() {
  return (
    <main className="relative min-h-screen">
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <Education />
      <Contact />
      <Footer />
    </main>
  );
}