import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Shield, ShieldCheck, Lock, KeyRound, Eye, EyeOff, Fingerprint, Wifi, RefreshCw,
  Bug, Skull, Worm, Ghost, UserX, Brain, Network, Database, Mail, MessageSquare,
  CreditCard, ShoppingBag, Phone, MapPin, Send, Download, FileText, BookOpen,
  GraduationCap, Image as ImageIcon, ChevronDown, ArrowRight, ArrowUp, Menu, X,
  Sparkles, Activity, Zap, Globe, Server, AlertTriangle, CheckCircle2, Github,
  Twitter, Linkedin, Youtube, Cloud, Smartphone, Star,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CyberShield — Cybersecurity Awareness" },
      { name: "description", content: "Protect your digital world from cyber threats. Learn to identify attacks, build strong passwords, and master online safety with CyberShield's interactive awareness platform." },
      { property: "og:title", content: "CyberShield — Cybersecurity Awareness" },
      { property: "og:description", content: "Interactive cybersecurity awareness: threats, safety tips, password checker, quiz, and resources." },
    ],
  }),
  component: CyberShieldPage,
});

/* ─────────────────────────────  PAGE  ───────────────────────────── */

function CyberShieldPage() {
  useScrollReveal();
  useMouseGlow();

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#050816] text-foreground">
      <BackgroundFX />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Threats />
        <SafetyTips />
        <PasswordChecker />
        <Quiz />
        <ScamExamples />
        <Resources />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

/* ─────────────────────────────  BACKGROUND FX  ───────────────────────────── */

function BackgroundFX() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-30"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 20% 0%, rgba(37,99,235,0.25), transparent 60%), radial-gradient(ellipse 60% 50% at 90% 30%, rgba(124,58,237,0.20), transparent 60%), radial-gradient(ellipse 80% 60% at 50% 100%, rgba(0,217,255,0.15), transparent 60%), linear-gradient(180deg, #050816, #0a1024)",
        }}
      />
      <div aria-hidden className="cyber-grid-bg pointer-events-none fixed inset-0 -z-20 opacity-40" />
      <Particles />
      <div
        id="mouse-glow"
        aria-hidden
        className="pointer-events-none fixed -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 blur-3xl transition-transform duration-200"
        style={{ background: "radial-gradient(circle, rgba(0,217,255,0.25), transparent 70%)" }}
      />
    </>
  );
}

function Particles() {
  const dots = useMemo(
    () =>
      Array.from({ length: 28 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 2 + Math.random() * 4,
        delay: Math.random() * 6,
        duration: 8 + Math.random() * 10,
        color: i % 3 === 0 ? "#7C3AED" : i % 3 === 1 ? "#2563EB" : "#00D9FF",
      })),
    [],
  );
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-20 overflow-hidden">
      {dots.map((d) => (
        <span
          key={d.id}
          className="absolute rounded-full"
          style={{
            left: `${d.left}%`,
            top: `${d.top}%`,
            width: d.size,
            height: d.size,
            background: d.color,
            boxShadow: `0 0 ${d.size * 4}px ${d.color}`,
            animation: `float-xy ${d.duration}s ease-in-out ${d.delay}s infinite`,
            opacity: 0.6,
          }}
        />
      ))}
    </div>
  );
}

/* ─────────────────────────────  SCROLL UTILS  ───────────────────────────── */

function ScrollProgress() {
  const [w, setW] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setW(total > 0 ? (h.scrollTop / total) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-[3px]">
      <div
        className="h-full transition-[width] duration-100"
        style={{ width: `${w}%`, background: "linear-gradient(90deg,#00D9FF,#7C3AED)" }}
      />
    </div>
  );
}

function ScrollToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`glass fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full text-primary transition-all duration-300 hover:glow-cyan ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useMouseGlow() {
  useEffect(() => {
    const el = document.getElementById("mouse-glow");
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      el.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
}

/* ─────────────────────────────  NAVBAR  ───────────────────────────── */

const NAV = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#threats", label: "Cyber Threats" },
  { href: "#tips", label: "Safety Tips" },
  { href: "#password", label: "Password Checker" },
  { href: "#quiz", label: "Quiz" },
  { href: "#resources", label: "Resources" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV.map((n) => n.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div
          className={`glass-strong flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all ${
            scrolled ? "shadow-[0_10px_40px_-10px_rgba(0,217,255,0.25)]" : ""
          }`}
        >
          <a href="#home" className="group flex items-center gap-2.5">
            <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary/30 to-accent/30 ring-1 ring-primary/40">
              <Shield className="h-5 w-5 text-primary" />
              <span className="absolute inset-0 animate-pulse-glow rounded-xl" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">
              Cyber<span className="text-gradient-cyan">Shield</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 xl:flex">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={`relative rounded-lg px-3 py-2 text-sm transition-colors ${
                  active === n.href
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {n.label}
                {active === n.href && (
                  <span
                    className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full"
                    style={{ background: "linear-gradient(90deg,#00D9FF,#7C3AED)" }}
                  />
                )}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#quiz"
              className="hidden rounded-xl bg-gradient-to-r from-primary to-secondary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[0_8px_30px_-10px_rgba(0,217,255,0.6)] transition-transform hover:scale-[1.03] md:inline-flex"
            >
              Get Started
            </a>
            <button
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-xl text-foreground xl:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="glass-strong mt-2 rounded-2xl p-3 xl:hidden">
            <ul className="grid gap-1">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm ${
                      active === n.href
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-white/5"
                    }`}
                  >
                    {n.label}
                    <ArrowRight className="h-4 w-4 opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}

/* ─────────────────────────────  HERO  ───────────────────────────── */

function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center pt-28">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="animate-fade-up">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Stay safe. Stay aware. Stay protected.
          </span>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl">
            Protect Your{" "}
            <span className="text-gradient animate-gradient bg-[linear-gradient(135deg,#00D9FF,#2563EB,#7C3AED,#00D9FF)]">
              Digital World
            </span>{" "}
            from Cyber Threats
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Learn how to stay safe online, identify cyber attacks, protect your personal information,
            and improve your digital security through interactive learning.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#about"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3 font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_rgba(0,217,255,0.7)] transition-transform hover:scale-[1.03]"
            >
              Learn More
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#quiz"
              className="glass inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-foreground transition-colors hover:text-primary"
            >
              <Zap className="h-4 w-4 text-primary" />
              Start Quiz
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[color:var(--success)]" />
              No login required
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[color:var(--success)]" />
              Free interactive tools
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[color:var(--success)]" />
              Updated for 2026
            </div>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      {/* Concentric rings */}
      <div className="absolute inset-0 animate-rotate-slow rounded-full border border-primary/20" />
      <div
        className="absolute inset-6 animate-rotate-slow rounded-full border border-accent/20"
        style={{ animationDirection: "reverse", animationDuration: "40s" }}
      />
      <div className="absolute inset-12 animate-rotate-slow rounded-full border border-secondary/20" style={{ animationDuration: "50s" }} />

      {/* Network nodes */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const r = 46;
        const x = 50 + Math.cos(angle) * r;
        const y = 50 + Math.sin(angle) * r;
        return (
          <span
            key={i}
            className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              boxShadow: "0 0 12px #00D9FF",
              animation: `float-y ${4 + i * 0.3}s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        );
      })}

      {/* Center shield */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-float-y">
        <div className="relative grid h-44 w-44 place-items-center rounded-[2rem] bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/30 p-6 backdrop-blur-xl ring-1 ring-primary/40 animate-pulse-glow">
          <ShieldCheck className="h-20 w-20 text-primary drop-shadow-[0_0_20px_rgba(0,217,255,0.8)]" />
          <span className="absolute -top-3 -right-3 grid h-10 w-10 place-items-center rounded-full bg-[color:var(--success)] text-xs font-bold text-[#06281a] shadow-lg">
            <CheckCircle2 className="h-5 w-5" />
          </span>
        </div>
      </div>

      {/* Floating chips */}
      <FloatChip className="left-2 top-8" icon={<Lock className="h-4 w-4" />} label="Encrypted" />
      <FloatChip className="right-2 top-20" icon={<Fingerprint className="h-4 w-4" />} label="MFA Enabled" delay={1} />
      <FloatChip className="bottom-12 left-6" icon={<Wifi className="h-4 w-4" />} label="Secure Wi-Fi" delay={2} />
      <FloatChip className="bottom-4 right-10" icon={<Activity className="h-4 w-4" />} label="Live Monitor" delay={1.5} />
    </div>
  );
}

function FloatChip({ icon, label, className = "", delay = 0 }: { icon: React.ReactNode; label: string; className?: string; delay?: number }) {
  return (
    <div
      className={`glass absolute flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-foreground ${className}`}
      style={{ animation: `float-y ${5 + delay}s ease-in-out ${delay}s infinite` }}
    >
      <span className="text-primary">{icon}</span>
      {label}
    </div>
  );
}

/* ─────────────────────────────  STATS  ───────────────────────────── */

function Stats() {
  const stats = [
    { label: "Cyber Attacks Every Day", end: 2200, suffix: "+", icon: AlertTriangle, color: "text-[color:var(--danger)]" },
    { label: "Phishing Detection Rate", end: 97, suffix: "%", icon: ShieldCheck, color: "text-primary" },
    { label: "Data Protection Score", end: 99, suffix: "%", icon: Database, color: "text-secondary" },
    { label: "Secure Browsing Tips", end: 150, suffix: "+", icon: Globe, color: "text-accent" },
  ];
  return (
    <section className="relative py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className="glass reveal tilt-card rounded-2xl p-6" style={{ transitionDelay: `${i * 80}ms` }}>
              <s.icon className={`h-6 w-6 ${s.color}`} />
              <div className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                <Counter end={s.end} />
                <span className="text-gradient-cyan">{s.suffix}</span>
              </div>
              <div className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({ end, duration = 1800 }: { end: number; duration?: number }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (t: number) => {
            const p = Math.min((t - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(eased * end));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      }
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [end, duration]);
  return <span ref={ref}>{val.toLocaleString()}</span>;
}

/* ─────────────────────────────  ABOUT  ───────────────────────────── */

function About() {
  const points = [
    { icon: Brain, title: "What is Cybersecurity?", text: "The practice of defending devices, networks, and data from malicious digital attacks." },
    { icon: ShieldCheck, title: "Why It Matters", text: "Every click, login, and download can be a target — awareness is your first line of defense." },
    { icon: Star, title: "Benefits of Awareness", text: "Lower risk, fewer scams, stronger privacy, and confidence in everything you do online." },
    { icon: GraduationCap, title: "For Students", text: "Protect your accounts, identity, and academic work from phishing and credential theft." },
    { icon: Server, title: "For Businesses", text: "Reduce breach risk, secure customer data, and build a culture of digital trust." },
    { icon: Smartphone, title: "For Everyone", text: "From banking to social media, simple habits keep your digital life safe." },
  ];
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          tag="About CyberShield"
          title={<>Awareness is the strongest <span className="text-gradient">cyber defense</span></>}
          subtitle="CyberShield is a free, interactive learning platform that turns complex security topics into clear, actionable habits anyone can master."
        />
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="reveal relative">
            <div className="glass relative aspect-[4/5] overflow-hidden rounded-3xl p-8">
              <div className="cyber-grid-bg absolute inset-0 opacity-30" />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/20" />
              <div className="relative grid h-full place-items-center">
                <div className="relative animate-float-y">
                  <div className="grid h-40 w-40 place-items-center rounded-3xl bg-gradient-to-br from-primary/40 to-accent/30 ring-1 ring-primary/40 animate-pulse-glow">
                    <Lock className="h-20 w-20 text-primary" />
                  </div>
                  <span className="absolute -left-10 top-4 grid h-12 w-12 place-items-center rounded-2xl glass text-primary">
                    <KeyRound className="h-5 w-5" />
                  </span>
                  <span className="absolute -right-12 top-10 grid h-12 w-12 place-items-center rounded-2xl glass text-accent">
                    <Fingerprint className="h-5 w-5" />
                  </span>
                  <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 grid h-12 w-12 place-items-center rounded-2xl glass text-secondary">
                    <Network className="h-5 w-5" />
                  </span>
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6 glass rounded-2xl p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Security Score</span>
                  <span className="font-semibold text-[color:var(--success)]">A+ · 98/100</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[98%] rounded-full" style={{ background: "linear-gradient(90deg,#00D9FF,#22C55E)" }} />
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {points.map((p, i) => (
              <div
                key={p.title}
                className="glass reveal tilt-card rounded-2xl p-5"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/30">
                  <p.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-base font-semibold">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────  THREATS  ───────────────────────────── */

const THREATS = [
  { icon: Mail, title: "Phishing", desc: "Fraudulent messages that trick you into revealing passwords or banking info.", tip: "Verify sender, hover links, never enter credentials from email links." },
  { icon: Bug, title: "Malware", desc: "Malicious software that damages devices or steals data silently in the background.", tip: "Install reputable antivirus and never run files from unknown sources." },
  { icon: Lock, title: "Ransomware", desc: "Locks your files and demands payment to release them — often unrecoverable.", tip: "Keep offline backups and patch your OS and apps weekly." },
  { icon: Eye, title: "Spyware", desc: "Quietly records what you type, see, and visit — a privacy nightmare.", tip: "Use anti-spyware tools and audit app permissions monthly." },
  { icon: Worm, title: "Trojan", desc: "Disguised as legitimate software, then opens a backdoor for attackers.", tip: "Download only from official stores and verify publisher signatures." },
  { icon: UserX, title: "Identity Theft", desc: "Criminals use your personal data to impersonate you online and offline.", tip: "Freeze credit, monitor statements, and use unique passwords." },
  { icon: Brain, title: "Social Engineering", desc: "Manipulation tactics that exploit human trust instead of technical flaws.", tip: "Pause before urgent requests — verify through a second channel." },
  { icon: KeyRound, title: "Password Attacks", desc: "Brute force, credential stuffing, and dictionary attacks on weak passwords.", tip: "Use 16+ character passphrases with a password manager." },
  { icon: Ghost, title: "DDoS Attacks", desc: "Floods of traffic that knock websites and services offline.", tip: "Use CDN/DDoS protection and rate-limit critical endpoints." },
  { icon: Database, title: "Data Breaches", desc: "Massive leaks of stored user data — emails, passwords, payment info.", tip: "Check haveibeenpwned, rotate passwords, enable MFA everywhere." },
];

function Threats() {
  return (
    <section id="threats" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          tag="Top Cyber Threats"
          title={<>Know your <span className="text-gradient">enemy</span></>}
          subtitle="From phishing to ransomware, learn how the most common attacks work — and exactly how to stop them."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {THREATS.map((t, i) => (
            <div
              key={t.title}
              className="group glass reveal tilt-card relative overflow-hidden rounded-2xl p-6"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 text-primary ring-1 ring-primary/30">
                  <t.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
                <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 p-3">
                  <div className="flex items-start gap-2 text-xs">
                    <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    <span className="text-foreground/90"><span className="font-semibold text-primary">Prevention: </span>{t.tip}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────  SAFETY TIPS  ───────────────────────────── */

const TIPS = [
  { icon: KeyRound, title: "Strong Passwords", desc: "Use 16+ character passphrases unique to every account." },
  { icon: Fingerprint, title: "Multi-Factor Authentication", desc: "Add a second layer — app codes or hardware keys beat SMS." },
  { icon: RefreshCw, title: "Software Updates", desc: "Patch your OS, browser, and apps the day fixes drop." },
  { icon: Globe, title: "Safe Browsing", desc: "Look for HTTPS, avoid suspicious downloads, and use ad blockers." },
  { icon: ShieldCheck, title: "Antivirus Protection", desc: "Real-time scanning catches threats before they spread." },
  { icon: Wifi, title: "Secure Wi-Fi", desc: "Strong WPA3 password and a VPN on public networks." },
  { icon: Cloud, title: "Data Backup", desc: "Follow 3-2-1: three copies, two media, one offsite." },
  { icon: Eye, title: "Online Privacy", desc: "Review privacy settings and minimize what you share publicly." },
  { icon: Mail, title: "Safe Email Usage", desc: "Don't click unknown links — verify sender domains carefully." },
  { icon: MessageSquare, title: "Secure Social Media", desc: "Lock down profiles, vet friend requests, watch for impostors." },
];

function SafetyTips() {
  return (
    <section id="tips" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          tag="Cyber Safety Tips"
          title={<>Habits that <span className="text-gradient">protect you</span> every day</>}
          subtitle="Ten essential practices to stay safe online — simple to start, powerful in combination."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {TIPS.map((t, i) => (
            <div
              key={t.title}
              className="group glass reveal tilt-card relative overflow-hidden rounded-2xl p-5"
              style={{ transitionDelay: `${(i % 5) * 60}ms` }}
            >
              <div
                className="absolute inset-x-0 top-0 h-0.5 opacity-60"
                style={{ background: "linear-gradient(90deg,#00D9FF,#7C3AED)" }}
              />
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 text-primary ring-1 ring-primary/30 transition-transform group-hover:scale-110">
                <t.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-sm font-semibold">{t.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────  PASSWORD CHECKER  ───────────────────────────── */

function PasswordChecker() {
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);

  const analysis = useMemo(() => analyzePassword(pw), [pw]);

  return (
    <section id="password" className="relative py-24">
      <div className="mx-auto max-w-5xl px-4">
        <SectionHeader
          tag="Interactive Tool"
          title={<>Password <span className="text-gradient">Strength Checker</span></>}
          subtitle="Test your password locally in your browser — nothing is sent over the network."
        />

        <div className="reveal glass mt-14 overflow-hidden rounded-3xl p-6 sm:p-10">
          <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Enter a password
          </label>
          <div className="mt-2 flex items-center gap-2 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 focus-within:border-primary/60 focus-within:glow-cyan">
            <KeyRound className="h-4 w-4 text-primary" />
            <input
              type={show ? "text" : "password"}
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder="Type or paste a password..."
              className="flex-1 bg-transparent font-mono text-base outline-none placeholder:text-muted-foreground/60"
              autoComplete="off"
            />
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-white/5 hover:text-primary"
              aria-label={show ? "Hide password" : "Show password"}
            >
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>

          {/* Strength meter */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Strength</span>
              <span className="font-semibold" style={{ color: analysis.color }}>
                {analysis.label}
              </span>
            </div>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-2 rounded-full bg-white/5 transition-all"
                  style={{
                    background:
                      i < analysis.tier
                        ? `linear-gradient(90deg, ${analysis.color}, ${analysis.color}cc)`
                        : undefined,
                    boxShadow: i < analysis.tier ? `0 0 14px ${analysis.color}80` : undefined,
                  }}
                />
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
              <span>Security score</span>
              <span className="font-mono text-foreground">{analysis.score}/100</span>
            </div>
          </div>

          {/* Checks grid */}
          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            {analysis.checks.map((c) => (
              <div key={c.label} className="flex items-center gap-2 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2 text-sm">
                {c.passed ? (
                  <CheckCircle2 className="h-4 w-4 text-[color:var(--success)]" />
                ) : (
                  <X className="h-4 w-4 text-[color:var(--danger)]" />
                )}
                <span className={c.passed ? "text-foreground" : "text-muted-foreground"}>{c.label}</span>
              </div>
            ))}
          </div>

          {analysis.suggestions.length > 0 && (
            <div className="mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                <Sparkles className="h-4 w-4" />
                Suggestions
              </div>
              <ul className="mt-2 grid gap-1.5 text-sm text-foreground/90">
                {analysis.suggestions.map((s) => (
                  <li key={s} className="flex items-start gap-2">
                    <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function analyzePassword(pw: string) {
  const checks = [
    { label: "At least 12 characters", passed: pw.length >= 12 },
    { label: "Contains uppercase letter", passed: /[A-Z]/.test(pw) },
    { label: "Contains lowercase letter", passed: /[a-z]/.test(pw) },
    { label: "Contains a number", passed: /\d/.test(pw) },
    { label: "Contains a symbol (!@#$…)", passed: /[^A-Za-z0-9]/.test(pw) },
    { label: "No common pattern (1234, qwerty, password)", passed: pw.length > 0 && !/(1234|qwerty|password|abc123|letmein|admin)/i.test(pw) },
  ];
  const passed = checks.filter((c) => c.passed).length;
  let score = 0;
  if (pw.length) {
    score = Math.min(100, passed * 14 + Math.min(pw.length * 2, 30));
  }
  let tier = 0;
  let label = "Empty";
  let color = "#475569";
  if (pw.length > 0) {
    if (score < 35) {
      tier = 1; label = "Weak"; color = "#EF4444";
    } else if (score < 60) {
      tier = 2; label = "Fair"; color = "#F59E0B";
    } else if (score < 85) {
      tier = 3; label = "Strong"; color = "#22C55E";
    } else {
      tier = 4; label = "Excellent"; color = "#00D9FF";
    }
  }
  const suggestions: string[] = [];
  if (pw.length < 16 && pw.length > 0) suggestions.push("Aim for 16+ characters — length beats complexity.");
  if (!/[A-Z]/.test(pw) || !/[a-z]/.test(pw)) suggestions.push("Mix uppercase and lowercase letters.");
  if (!/\d/.test(pw)) suggestions.push("Add at least two numbers.");
  if (!/[^A-Za-z0-9]/.test(pw)) suggestions.push("Add symbols like ! @ # $ % &.");
  if (pw && /(.)\1{2,}/.test(pw)) suggestions.push("Avoid repeating characters (aaa, 111).");
  if (pw && /(1234|qwerty|password|admin)/i.test(pw)) suggestions.push("Avoid common patterns and dictionary words.");
  if (!pw) suggestions.push("Try a passphrase: 4 random words joined together.");
  return { score, tier, label, color, checks, suggestions };
}

/* ─────────────────────────────  QUIZ  ───────────────────────────── */

const QUIZ: { q: string; choices: string[]; answer: number; explain: string }[] = [
  { q: "What is phishing?", choices: ["A type of antivirus", "Fraudulent attempt to steal sensitive info via fake messages", "A secure encryption method", "A firewall feature"], answer: 1, explain: "Phishing uses fake emails, sites, or texts to trick you into revealing credentials." },
  { q: "Which is the strongest password?", choices: ["password123", "John2024", "P@ssw0rd!", "correct-horse-battery-staple-7%"], answer: 3, explain: "Long passphrases with mixed characters are far harder to crack than short complex ones." },
  { q: "MFA stands for…", choices: ["Multi-Folder Access", "Multi-Factor Authentication", "Mobile Firewall App", "Modern File Archive"], answer: 1, explain: "MFA adds a second verification step — even if your password leaks, accounts stay safe." },
  { q: "Ransomware typically…", choices: ["Encrypts your files for ransom", "Speeds up your PC", "Installs new fonts", "Updates Windows"], answer: 0, explain: "Ransomware locks your data and demands payment — backups are the best defense." },
  { q: "Public Wi-Fi is safer when you use…", choices: ["No password", "A VPN", "Bluetooth", "Airplane mode"], answer: 1, explain: "A VPN encrypts your traffic, hiding it from snoopers on the same network." },
  { q: "Which link looks suspicious?", choices: ["https://accounts.google.com", "https://github.com/login", "https://g00gle-secure-login.xyz/verify", "https://www.microsoft.com"], answer: 2, explain: "Look-alike domains (g00gle, .xyz) and 'verify' paths are classic phishing signals." },
  { q: "A trojan is…", choices: ["A safe utility", "Malware disguised as legitimate software", "A type of firewall", "An email filter"], answer: 1, explain: "Trojans hide inside seemingly useful apps, opening backdoors once installed." },
  { q: "How often should you update software?", choices: ["Never", "Once a year", "As soon as updates release", "Only when something breaks"], answer: 2, explain: "Updates patch security holes — install them quickly." },
  { q: "Best place to store passwords?", choices: ["A sticky note", "Browser auto-save only", "Reputable password manager", "Notes app"], answer: 2, explain: "Password managers generate, store, and autofill unique passwords securely." },
  { q: "If an email demands urgent action and a link, you should…", choices: ["Click immediately", "Reply with your password", "Verify with the company via official channels", "Forward to friends"], answer: 2, explain: "Urgency is a manipulation tactic — always verify through known official channels." },
];

function Quiz() {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [done, setDone] = useState(false);

  const total = QUIZ.length;
  const score = answers.reduce((s, a, i) => s + (a === QUIZ[i].answer ? 1 : 0), 0);

  const next = () => {
    if (picked == null) return;
    const newAns = [...answers, picked];
    setAnswers(newAns);
    setPicked(null);
    if (step + 1 >= total) setDone(true);
    else setStep(step + 1);
  };
  const restart = () => {
    setStep(0); setPicked(null); setAnswers([]); setDone(false);
  };

  const current = QUIZ[step];
  const progress = ((done ? total : step) / total) * 100;

  return (
    <section id="quiz" className="relative py-24">
      <div className="mx-auto max-w-4xl px-4">
        <SectionHeader
          tag="Test Your Knowledge"
          title={<>Cybersecurity <span className="text-gradient">Quiz</span></>}
          subtitle="10 quick questions — instant feedback, explanations, and a final score."
        />

        <div className="reveal glass mt-14 overflow-hidden rounded-3xl p-6 sm:p-10">
          {/* Progress */}
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{done ? "Complete" : `Question ${step + 1} of ${total}`}</span>
            <span className="font-mono">{Math.round(progress)}%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${progress}%`, background: "linear-gradient(90deg,#00D9FF,#7C3AED)" }}
            />
          </div>

          {!done ? (
            <div key={step} className="mt-8 animate-fade-up">
              <h3 className="text-xl font-semibold sm:text-2xl">{current.q}</h3>
              <div className="mt-6 grid gap-3">
                {current.choices.map((c, i) => {
                  const isPicked = picked === i;
                  const isCorrect = i === current.answer;
                  const reveal = picked != null;
                  const stateClass = !reveal
                    ? isPicked
                      ? "border-primary/60 bg-primary/10"
                      : "border-white/10 hover:border-primary/40 hover:bg-white/5"
                    : isCorrect
                    ? "border-[color:var(--success)]/60 bg-[color:var(--success)]/10"
                    : isPicked
                    ? "border-[color:var(--danger)]/60 bg-[color:var(--danger)]/10"
                    : "border-white/10 opacity-60";
                  return (
                    <button
                      key={i}
                      onClick={() => picked == null && setPicked(i)}
                      disabled={picked != null}
                      className={`group flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition-all ${stateClass}`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/5 text-xs font-bold text-muted-foreground">
                          {String.fromCharCode(65 + i)}
                        </span>
                        {c}
                      </span>
                      {reveal && isCorrect && <CheckCircle2 className="h-5 w-5 text-[color:var(--success)]" />}
                      {reveal && !isCorrect && isPicked && <X className="h-5 w-5 text-[color:var(--danger)]" />}
                    </button>
                  );
                })}
              </div>

              {picked != null && (
                <div className="mt-5 rounded-2xl border border-primary/20 bg-primary/5 p-4 text-sm">
                  <div className="flex items-center gap-2 font-semibold text-primary">
                    <Sparkles className="h-4 w-4" /> Explanation
                  </div>
                  <p className="mt-1.5 text-foreground/90">{current.explain}</p>
                </div>
              )}

              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  Score so far: {answers.reduce((s, a, i) => s + (a === QUIZ[i].answer ? 1 : 0), 0)} / {step + (picked != null ? 1 : 0)}
                </span>
                <button
                  onClick={next}
                  disabled={picked == null}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all disabled:cursor-not-allowed disabled:opacity-40 enabled:hover:scale-[1.03]"
                >
                  {step + 1 >= total ? "Finish" : "Next"} <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-10 text-center animate-fade-up">
              <div className="mx-auto grid h-24 w-24 place-items-center rounded-3xl bg-gradient-to-br from-primary/30 to-accent/30 ring-1 ring-primary/40 animate-pulse-glow">
                <ShieldCheck className="h-12 w-12 text-primary" />
              </div>
              <div className="mt-6 text-5xl font-extrabold font-display">
                <span className="text-gradient">{score}</span>
                <span className="text-muted-foreground"> / {total}</span>
              </div>
              <p className="mt-2 text-muted-foreground">
                {score >= 9 ? "Outstanding — you're a cybersecurity pro!" :
                 score >= 7 ? "Great job — solid security awareness." :
                 score >= 5 ? "Not bad — review the tips above to level up." :
                 "Keep learning — every section here will help."}
              </p>
              <button
                onClick={restart}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
              >
                <RefreshCw className="h-4 w-4" /> Restart Quiz
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────  SCAM EXAMPLES  ───────────────────────────── */

function ScamExamples() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          tag="Real Scam Examples"
          title={<>Spot the <span className="text-gradient">red flags</span></>}
          subtitle="Realistic mockups annotated with the warning signs scammers count on you to miss."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <ScamCard
            icon={CreditCard}
            kind="Fake Banking Website"
            url="https://secure-bank-update.com"
            flags={[".com domain pretends to be your bank", "Missing HTTPS certificate", "Asks for PIN + OTP together"]}
          >
            <div className="rounded-xl border border-white/10 bg-black/40 p-4">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-[color:var(--danger)]" />
                <span className="line-through">https://</span>
                <span className="text-[color:var(--danger)]">secure-bank-update.com/login</span>
              </div>
              <div className="mt-3 font-display text-sm font-semibold">Verify Your Account Immediately</div>
              <div className="mt-2 grid gap-2 text-xs">
                <input disabled placeholder="Username" className="rounded-md border border-white/10 bg-white/5 px-2 py-1.5" />
                <input disabled placeholder="Password" className="rounded-md border border-white/10 bg-white/5 px-2 py-1.5" />
                <input disabled placeholder="ATM PIN + OTP" className="rounded-md border border-[color:var(--danger)]/60 bg-[color:var(--danger)]/10 px-2 py-1.5" />
              </div>
            </div>
          </ScamCard>

          <ScamCard
            icon={Mail}
            kind="Fake Email"
            url="security@app1e-support.com"
            flags={["Sender domain uses '1' instead of 'l'", "Generic greeting 'Dear Customer'", "Urgent threat to suspend account"]}
          >
            <div className="rounded-xl border border-white/10 bg-black/40 p-4 text-xs">
              <div className="text-muted-foreground">From: <span className="text-[color:var(--danger)]">security@app1e-support.com</span></div>
              <div className="text-muted-foreground">Subject: <span className="text-foreground">Action Required: Account Will Be Locked</span></div>
              <div className="mt-3 text-foreground/90">
                Dear Customer, <br />
                Your Apple ID has been suspended. <span className="rounded bg-[color:var(--danger)]/20 px-1 text-[color:var(--danger)]">Click here within 24 hours</span> to reactivate.
              </div>
            </div>
          </ScamCard>

          <ScamCard
            icon={Phone}
            kind="Fake SMS"
            url="+1 (555) 010-9912"
            flags={["Random short-link", "Money + urgency combo", "Unknown number"]}
          >
            <div className="rounded-xl border border-white/10 bg-black/40 p-4 text-xs">
              <div className="text-muted-foreground">From: <span className="text-foreground">+1 (555) 010-9912</span></div>
              <div className="mt-3 rounded-2xl bg-secondary/20 p-3 text-foreground/90">
                Congrats! You won ₹50,000. <br />
                Claim now: <span className="text-[color:var(--danger)]">http://bit.ly/cl41m-prize</span>
              </div>
            </div>
          </ScamCard>

          <ScamCard
            icon={ShoppingBag}
            kind="Fake Shopping Website"
            url="https://luxury-deals-outlet.shop"
            flags={["Prices 90% below market", "No contact info or address", "Only crypto / wire payment"]}
          >
            <div className="rounded-xl border border-white/10 bg-black/40 p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold">Designer Watch</span>
                <span>
                  <span className="text-muted-foreground line-through">$2,499</span>{" "}
                  <span className="text-[color:var(--danger)] font-bold">$129</span>
                </span>
              </div>
              <div className="mt-2 grid grid-cols-3 gap-1">
                {[1,2,3].map(i => <div key={i} className="aspect-square rounded-md bg-gradient-to-br from-white/10 to-white/5" />)}
              </div>
              <div className="mt-3 text-xs text-[color:var(--danger)]">Crypto only · No returns</div>
            </div>
          </ScamCard>

          <ScamCard
            icon={MessageSquare}
            kind="Fake WhatsApp Message"
            url="+44 7700 900812"
            flags={["Pretends to be a family member", "Asks for urgent money transfer", "New unknown number"]}
          >
            <div className="rounded-xl border border-white/10 bg-black/40 p-4 text-xs">
              <div className="text-muted-foreground">Unknown · +44 7700 900812</div>
              <div className="mt-3 max-w-[80%] rounded-2xl bg-[color:var(--success)]/15 p-3 text-foreground/90">
                Hi mom, my phone broke and I'm using a friend's. Can you send $500 to this account urgently? I'll explain later.
              </div>
            </div>
          </ScamCard>

          <div className="glass relative overflow-hidden rounded-3xl p-6">
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/15 text-primary ring-1 ring-primary/40">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-xl font-semibold">Universal rule</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              If a message creates urgency, asks for money or credentials, or pushes you to a link — stop. Verify
              through an official channel you trust. Real institutions never demand sensitive info this way.
            </p>
            <a href="#tips" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
              See safety tips <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ScamCard({
  icon: Icon, kind, url, flags, children,
}: { icon: typeof Mail; kind: string; url: string; flags: string[]; children: React.ReactNode }) {
  return (
    <div className="glass reveal tilt-card relative overflow-hidden rounded-3xl p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-[color:var(--danger)]/15 text-[color:var(--danger)] ring-1 ring-[color:var(--danger)]/40">
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <div className="text-xs font-medium uppercase tracking-widest text-[color:var(--danger)]">{kind}</div>
            <div className="font-mono text-xs text-muted-foreground">{url}</div>
          </div>
        </div>
        <span className="rounded-full bg-[color:var(--danger)]/15 px-3 py-1 text-xs font-semibold text-[color:var(--danger)]">
          SCAM
        </span>
      </div>
      <div className="mt-5">{children}</div>
      <ul className="mt-5 grid gap-1.5">
        {flags.map((f) => (
          <li key={f} className="flex items-start gap-2 text-xs text-foreground/90">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[color:var(--warning)]" />
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─────────────────────────────  RESOURCES  ───────────────────────────── */

const RESOURCES = [
  { icon: BookOpen, title: "Cyber Safety Guide", desc: "Complete 40-page primer on staying safe online.", size: "PDF · 3.2 MB" },
  { icon: KeyRound, title: "Password Checklist", desc: "Printable checklist to audit every account.", size: "PDF · 480 KB" },
  { icon: Globe, title: "Internet Safety Guide", desc: "Browsing, downloads, social media — covered.", size: "PDF · 2.1 MB" },
  { icon: ImageIcon, title: "Cyber Awareness Poster", desc: "High-res poster for classrooms & offices.", size: "PNG · 4.8 MB" },
  { icon: GraduationCap, title: "Student Security Guide", desc: "Made for students — quick, clear, actionable.", size: "PDF · 1.6 MB" },
];

function Resources() {
  return (
    <section id="resources" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          tag="Learning Resources"
          title={<>Free downloadable <span className="text-gradient">guides</span></>}
          subtitle="Take the lessons offline — practical, beautifully designed resources you can share."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {RESOURCES.map((r, i) => (
            <div
              key={r.title}
              className="group glass reveal tilt-card relative overflow-hidden rounded-3xl p-6"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/15 blur-3xl transition-opacity group-hover:opacity-100" />
              <div className="relative flex items-start justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 text-primary ring-1 ring-primary/30">
                  <r.icon className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-white/5 px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                  {r.size}
                </span>
              </div>
              <h3 className="relative mt-4 text-lg font-semibold">{r.title}</h3>
              <p className="relative mt-2 text-sm text-muted-foreground">{r.desc}</p>
              <button className="relative mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-4 py-2.5 text-sm font-semibold text-primary transition-all hover:bg-primary/15 hover:glow-cyan">
                <Download className="h-4 w-4" /> Download
              </button>
            </div>
          ))}
          <div className="glass reveal relative overflow-hidden rounded-3xl p-6">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/15" />
            <div className="relative">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent text-primary-foreground">
                <FileText className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">More coming soon</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Want a resource we haven't built yet? Tell us in the contact form below and we'll add it to the roadmap.
              </p>
              <a href="#contact" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                Request a resource <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────  FAQ  ───────────────────────────── */

const FAQS = [
  { q: "What is phishing?", a: "Phishing is a social-engineering attack where criminals impersonate trusted brands or people via email, SMS, or fake websites to steal credentials, banking info, or personal data." },
  { q: "How can I protect my password?", a: "Use a unique 16+ character passphrase for every account, store it in a reputable password manager, and enable multi-factor authentication everywhere it's offered." },
  { q: "What is ransomware?", a: "Ransomware is malware that encrypts your files and demands payment to unlock them. The best defense is offline, versioned backups and keeping your systems patched." },
  { q: "Why should I update my software?", a: "Updates patch security vulnerabilities that attackers actively exploit. Delaying updates is one of the most common ways devices get compromised." },
  { q: "Is public Wi-Fi safe?", a: "Public Wi-Fi can be risky — others on the network may snoop on unencrypted traffic. Always use a trusted VPN and avoid logging into sensitive accounts on open networks." },
  { q: "What is Multi-Factor Authentication?", a: "MFA requires a second proof of identity beyond your password — like an app code or hardware key — so even if your password leaks, your account stays protected." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-24">
      <div className="mx-auto max-w-4xl px-4">
        <SectionHeader
          tag="FAQ"
          title={<>Frequently asked <span className="text-gradient">questions</span></>}
          subtitle="Short, clear answers to the questions we hear most often."
        />
        <div className="reveal mt-14 grid gap-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`glass overflow-hidden rounded-2xl transition-all ${isOpen ? "ring-1 ring-primary/40" : ""}`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-3 text-sm font-semibold sm:text-base">
                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-primary/15 text-primary text-xs">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {f.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-primary transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  className="grid transition-all duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────  CONTACT  ───────────────────────────── */

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          tag="Get in Touch"
          title={<>Let's <span className="text-gradient">talk security</span></>}
          subtitle="Questions, suggestions, or partnership ideas — we'd love to hear from you."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="reveal grid gap-4">
            <ContactItem icon={Mail} label="Email" value="hello@cybershield.dev" />
            <ContactItem icon={Phone} label="Phone" value="+1 (555) 010-2026" />
            <ContactItem icon={MapPin} label="Address" value="Cyber District, Building 42, Singapore" />
            <div className="glass rounded-2xl p-5">
              <div className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Follow us</div>
              <div className="mt-3 flex items-center gap-2">
                {[
                  { icon: Twitter, href: "#" }, { icon: Linkedin, href: "#" },
                  { icon: Github, href: "#" }, { icon: Youtube, href: "#" },
                ].map((s, i) => (
                  <a
                    key={i}
                    href={s.href}
                    className="grid h-10 w-10 place-items-center rounded-xl glass text-muted-foreground transition-all hover:text-primary hover:glow-cyan"
                    aria-label="Social link"
                  >
                    <s.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form
            className="reveal glass rounded-3xl p-6 sm:p-8"
            onSubmit={(e) => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 4000); }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" placeholder="Your full name" />
              <Field label="Email" type="email" placeholder="you@example.com" />
            </div>
            <div className="mt-4">
              <Field label="Subject" placeholder="How can we help?" />
            </div>
            <div className="mt-4">
              <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Message</label>
              <textarea
                required
                rows={5}
                placeholder="Tell us more..."
                className="mt-2 w-full resize-none rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none placeholder:text-muted-foreground/60 focus:border-primary/60 focus:glow-cyan"
              />
            </div>
            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-secondary px-6 py-3.5 font-semibold text-primary-foreground transition-transform hover:scale-[1.02] sm:w-auto"
            >
              {sent ? <><CheckCircle2 className="h-4 w-4" /> Message sent</> : <><Send className="h-4 w-4" /> Send Message</>}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function ContactItem({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) {
  return (
    <div className="glass tilt-card flex items-center gap-4 rounded-2xl p-5">
      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 text-primary ring-1 ring-primary/30">
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <div className="text-xs font-medium uppercase tracking-widest text-muted-foreground">{label}</div>
        <div className="truncate text-sm font-semibold text-foreground">{value}</div>
      </div>
    </div>
  );
}

function Field({ label, type = "text", placeholder }: { label: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">{label}</label>
      <input
        required
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none placeholder:text-muted-foreground/60 focus:border-primary/60 focus:glow-cyan"
      />
    </div>
  );
}

/* ─────────────────────────────  FOOTER  ───────────────────────────── */

function Footer() {
  return (
    <footer className="relative mt-20 border-t border-white/5">
      <div className="absolute inset-x-0 top-0 mx-auto h-px max-w-3xl bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <a href="#home" className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary/30 to-accent/30 ring-1 ring-primary/40">
              <Shield className="h-5 w-5 text-primary" />
            </span>
            <span className="font-display text-lg font-bold">
              Cyber<span className="text-gradient-cyan">Shield</span>
            </span>
          </a>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            A free, interactive cybersecurity awareness platform — built so anyone can master the habits that
            keep their digital life safe.
          </p>
        </div>

        <FooterCol title="Quick Links" links={[
          { label: "Home", href: "#home" }, { label: "About", href: "#about" },
          { label: "Cyber Threats", href: "#threats" }, { label: "Safety Tips", href: "#tips" },
        ]} />
        <FooterCol title="Resources" links={[
          { label: "Password Checker", href: "#password" }, { label: "Quiz", href: "#quiz" },
          { label: "Guides", href: "#resources" }, { label: "FAQ", href: "#faq" },
        ]} />
        <FooterCol title="Company" links={[
          { label: "Contact", href: "#contact" }, { label: "Privacy Policy", href: "#" },
          { label: "Terms & Conditions", href: "#" }, { label: "hello@cybershield.dev", href: "#" },
        ]} />
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-muted-foreground sm:flex-row">
          <span>© 2026 CyberShield. All Rights Reserved.</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[color:var(--success)]" />
            All systems secure
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-widest text-foreground">{title}</div>
      <ul className="mt-4 grid gap-2">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─────────────────────────────  SHARED  ───────────────────────────── */

function SectionHeader({ tag, title, subtitle }: { tag: string; title: React.ReactNode; subtitle: string }) {
  return (
    <div className="reveal mx-auto max-w-2xl text-center">
      <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-primary">
        <Sparkles className="h-3.5 w-3.5" />
        {tag}
      </span>
      <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
        {subtitle}
      </p>
    </div>
  );
}
