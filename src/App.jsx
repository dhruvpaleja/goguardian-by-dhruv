import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

function Reveal({ children, delay = 0, className = "", as = "div" }) {
  const C = motion[as];
  return (
    <C className={className} initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}>{children}</C>
  );
}

function useLenis() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf, lenis;
    import("lenis").then(({ default: Lenis }) => {
      lenis = new Lenis({ lerp: 0.1 });
      const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    });
    return () => { cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);
}

/* ---------- copy from goguardian.com (8 Dec 2026) ---------- */
const PRODUCTS = [
  { key: "Admin", img: "img/p-admin.avif", title: "The #1 choice for K-12 web filtering", body: "AI-powered threat detection and granular control over filtering policies across every operating system.", pts: ["18x more proxies blocked", "Actionable alerts and instant insights", "Centralized compliance reporting"], href: "https://www.goguardian.com/admin" },
  { key: "Teacher", img: "img/p-teacher.avif", title: "The most loved classroom management tool, used by 2M+ teachers", body: "Keep students on task, personalize lessons, and privately answer questions or give guidance in 1-1 chat.", pts: ["15.3M students supported in classrooms", "Maximize tech adoption with less IT burden", "Reclaim a week of instructional time each year"], href: "https://www.goguardian.com/teacher" },
  { key: "Beacon", img: "img/p-beacon.avif", title: "Estimated 18,623 students prevented from physical harm since March 2020", body: "Proactive AI detection that spots warning signs of self-harm or violence, so staff can assess risk and take action fast.", pts: ["87% say their students and communities are safer", "Customize alerts and escalation paths", "Contextual alerts enable fast response"], href: "https://www.goguardian.com/beacon" },
  { key: "Discover", img: "img/p-discover.avif", isNew: true, title: "Compliance and risk management that pays for itself", body: "Compliance oversight and app usage metrics for ROI insights and recommendations you need to save time and money.", pts: ["Track and optimize licensing", "Address compliance and privacy risks", "Maximize budget impact"], href: "https://www.goguardian.com/discover" },
  { key: "Hall Pass", img: "img/p-hallpass.avif", isNew: true, title: "Safer hallways. More classroom learning.", body: "Reduce classroom disruptions and digitally manage and enforce hall pass policies site-wide or for specific groups.", pts: ["Improve physical security", "Turn behavioral trends into AI-driven policies", "Reclaim instructional time"], href: "https://www.goguardian.com/hall-pass" },
  { key: "Visitor", img: "img/p-visitor.avif", isNew: true, title: "The most complete visitor management solution in K-12", body: "Protect students and staff with visitor screening, watchlists and alerts, and check-in that's easy, fast, and reliable.", pts: ["Customizable visitor screening and staff alerts", "Seamless integration with existing tech and GoGuardian Hall Pass", "Deep reporting on visit activity and patterns"], href: "https://www.goguardian.com/visitor" },
];

const QUOTES = [
  { q: "It has saved lives in our district... You can rest well at night, knowing you are changing districts and saving lives.", n: "Dr. Jim Cummins", r: "Neosho School District", fixed: true },
  { q: "With GoGuardian, we were able to consolidate down to a single filtering system and start using that for all our networks. It didn't matter what device you brought, we're able to filter that.", n: "Adam Johns", r: "Camdenton School District" },
  { q: "What we really liked about GoGuardian was the ease of use and the ease of install. I loved the fact that with GoGuardian I was up and running in literally three minutes.", n: "Mike Daugherty", r: "Chagrin Falls School District" },
  { q: "There's not a world where you can just teach one lesson and it'd be to everybody. You can use GoGuardian Teacher as a differentiation tool.", n: "Patricia Colden", r: "Lee County Schools" },
];

const DISTRICTS = [["img/d-nyc.avif", "NYC Public Schools"], ["img/d-chicago.avif", "Chicago Public Schools"], ["img/d-clark.avif", "Clark County School District"], ["img/d-kentucky.avif", "Kentucky Department of Education"]];

// GoGuardian's own daily figures, spread evenly over a day.
const PER_DAY = { events: 2.4e9, pages: 689e6, sessions: 800e3 };
const fmt = (n) => Math.floor(n).toLocaleString("en-US");

/* ---------- pieces ---------- */
function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <img src="img/logo-white.svg" alt="GoGuardian x Pear Deck Learning" className="h-9 w-auto" />
        <nav className="hidden items-center gap-7 text-[15px] font-medium text-white/80 md:flex">
          <a href="#products" className="hover:text-white">Products</a>
          <a href="#scale" className="hover:text-white">Scale</a>
          <a href="#search" className="hover:text-white">Search preview</a>
          <a href="#fixes" className="hover:text-white">Fixes</a>
        </nav>
        <a href="https://www.goguardian.com/demo" className="rounded-full bg-cta px-5 py-2.5 text-[14px] font-bold text-white transition hover:-translate-y-0.5">Request a demo</a>
      </div>
    </header>
  );
}

function KineticWords({ text, delay = 0, className = "" }) {
  return text.split(" ").map((w, i) => (
    <motion.span key={i} className={"inline-block pr-[0.24em] " + className}
      initial={{ opacity: 0, y: "0.55em", filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.85, ease: EASE, delay: delay + i * 0.06 }}>{w}</motion.span>
  ));
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 70]);
  return (
    <section className="hero-bg relative overflow-hidden text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-14 md:grid-cols-[1.05fr_1fr] md:px-8 md:pb-28 md:pt-24">
        <div>
          <h1 className="display text-[clamp(2.8rem,6.6vw,5.8rem)]">
            <KineticWords text="#1 for" /><KineticWords text="outcomes" delay={0.12} className="accent text-periwinkle" /><KineticWords text="in student safety and productivity" delay={0.2} />
          </h1>
          <Reveal delay={0.6} as="p" className="mt-6 max-w-xl text-[18px] leading-relaxed text-white/80">
            Web filtering, classroom management and student safety on every device. GoGuardian helps over 70% of top districts create safer schools, empowered teachers, and thriving students.
          </Reveal>
          <Reveal delay={0.7} className="mt-8 flex flex-wrap gap-3">
            <a href="https://www.goguardian.com/demo" className="rounded-full bg-white px-7 py-4 text-[16px] font-bold text-navy transition hover:-translate-y-0.5">Connect with sales</a>
            <a href="#products" className="rounded-full border-2 border-white/30 px-7 py-4 text-[16px] font-bold transition hover:border-white">Explore products</a>
          </Reveal>
        </div>
        <motion.div style={{ y }} initial={{ opacity: 0, scale: 0.96, filter: "blur(14px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} transition={{ duration: 1.2, ease: EASE, delay: 0.25 }}>
          <img src="img/hero.avif" alt="GoGuardian dashboards on a desktop, laptop, tablet and phone" className="w-full drop-shadow-[0_40px_60px_rgba(0,0,0,.35)]" />
        </motion.div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-white/10 px-5 md:px-8">
          {[["25M+", "students, 50% of US K-12"], ["2M+", "educators trust GoGuardian"], ["2.4B+", "browsing events every day"]].map(([n, l], i) => (
            <Reveal key={n} delay={0.1 * i} className="px-3 py-6 md:px-8 md:py-8">
              <div className="text-[clamp(1.6rem,3.6vw,2.8rem)] font-extrabold tracking-[-0.04em]">{n}</div>
              <div className="text-[13px] text-white/70 md:text-[15px]">{l}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Districts() {
  const row = [...DISTRICTS, ...DISTRICTS, ...DISTRICTS];
  return (
    <div className="border-b border-line bg-white py-7">
      <p className="mb-5 text-center text-[13px] font-semibold uppercase tracking-[0.14em] text-slate">Trusted by top districts</p>
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="marquee flex w-max items-center gap-16">
          {[...row, ...row].map(([src, alt], i) => <img key={i} src={src} alt={alt} className="h-11 w-auto object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0" />)}
        </div>
      </div>
    </div>
  );
}

/* ---------- wow: live scale counter ---------- */
function Scale() {
  const [t, setT] = useState(0);
  const start = useRef(0);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!on) return;
    start.current = performance.now();
    let raf;
    const loop = () => { setT((performance.now() - start.current) / 1000); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [on]);
  const rows = [
    ["browsing events processed", PER_DAY.events, "2.4B+ a day"],
    ["web pages scanned", PER_DAY.pages, "689M a day"],
    ["classroom sessions managed", PER_DAY.sessions, "800K a day"],
  ];
  return (
    <section id="scale" className="scroll-mt-20 bg-ink py-20 text-white md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div onViewportEnter={() => setOn(true)} viewport={{ once: true }}>
          <Reveal as="h2" className="h2 max-w-3xl text-[clamp(2.1rem,4.6vw,3.8rem)]">Since you opened this section, GoGuardian has <span className="accent text-sky">already</span> done this:</Reveal>
        </motion.div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {rows.map(([label, perDay, src], i) => (
            <Reveal key={label} delay={i * 0.08} className="rounded-3xl border border-white/10 bg-white/[0.04] p-7">
              <div className="tabnum text-[clamp(2.2rem,4.4vw,3.6rem)] font-extrabold tracking-[-0.04em] text-sky">{fmt((perDay / 86400) * t)}</div>
              <div className="mt-1 text-[16px] font-semibold">{label}</div>
              <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/10"><div className="h-full bg-sky" style={{ width: `${((t % 10) / 10) * 100}%` }} /></div>
              <div className="mt-3 text-[13px] text-white/60">at GoGuardian's stated rate of {src}</div>
            </Reveal>
          ))}
        </div>
        <Reveal as="p" className="mt-6 text-[13px] text-white/50">Live estimate from the daily figures on goguardian.com, spread evenly over 24 hours. Starts at zero when this section scrolls into view.</Reveal>
      </div>
    </section>
  );
}

/* ---------- product switcher ---------- */
function Products() {
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (hover || window.innerWidth < 768) return;
    const id = setInterval(() => setI((x) => (x + 1) % PRODUCTS.length), 6500);
    return () => clearInterval(id);
  }, [hover]);
  const p = PRODUCTS[i];
  return (
    <section id="products" className="scroll-mt-20 bg-mist py-20 md:py-28" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal as="h2" className="h2 max-w-3xl text-[clamp(2.1rem,4.6vw,3.8rem)]">Six products. <span className="accent text-cta">One</span> safer school day.</Reveal>
        {/* desktop: tabs + stage */}
        <div className="mt-10 hidden md:block">
          <div className="flex gap-2" role="tablist">
            {PRODUCTS.map((x, j) => (
              <button key={x.key} role="tab" aria-selected={i === j} onClick={() => setI(j)}
                className={"relative rounded-full px-5 py-2.5 text-[15px] font-bold transition " + (i === j ? "text-white" : "text-slate hover:text-ink")}>
                {i === j && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-cta" transition={{ duration: 0.5, ease: EASE }} />}
                <span className="relative">{x.key}{x.isNew && <span className={"ml-1.5 text-[11px] " + (i === j ? "text-sky" : "text-cta")}>NEW</span>}</span>
              </button>
            ))}
          </div>
          <div className="mt-8 grid min-h-[460px] grid-cols-[1fr_1.15fr] items-center gap-12 rounded-[28px] bg-white p-10 shadow-[0_30px_80px_-50px_rgba(12,36,80,.5)]">
            <AnimatePresence mode="wait">
              <motion.div key={p.key} initial={{ opacity: 0, y: 14, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease: EASE }}>
                <div className="text-[13px] font-bold uppercase tracking-[0.14em] text-cta">GoGuardian {p.key}</div>
                <h3 className="mt-3 text-[30px] font-extrabold leading-[1.08] tracking-[-0.03em]">{p.title}</h3>
                <p className="mt-4 text-[17px] leading-relaxed text-slate">{p.body}</p>
                <ul className="mt-6 space-y-2.5">{p.pts.map((t) => <li key={t} className="flex gap-3 text-[16px] font-semibold"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sky" />{t}</li>)}</ul>
                <a href={p.href} className="mt-7 inline-block font-bold text-cta hover:underline">Learn more about GoGuardian {p.key} →</a>
              </motion.div>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.img key={p.img} src={p.img} alt={`GoGuardian ${p.key} dashboard`} className="w-full rounded-2xl"
                initial={{ opacity: 0, scale: 0.97, filter: "blur(8px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: EASE }} />
            </AnimatePresence>
          </div>
          <div className="mt-4 flex gap-1.5">{PRODUCTS.map((x, j) => <span key={x.key} className={"h-1 flex-1 rounded-full " + (j === i ? "bg-cta" : "bg-line")} />)}</div>
        </div>
        {/* mobile: accordion */}
        <div className="mt-8 space-y-3 md:hidden">
          {PRODUCTS.map((x, j) => (
            <div key={x.key} className="overflow-hidden rounded-2xl bg-white">
              <button onClick={() => setI(j)} aria-expanded={i === j} className="flex w-full items-center justify-between px-5 py-4 text-left">
                <span className="text-[17px] font-extrabold">GoGuardian {x.key}{x.isNew && <span className="ml-2 text-[11px] text-cta">NEW</span>}</span>
                <span className={"text-[22px] text-cta transition " + (i === j ? "rotate-45" : "")}>+</span>
              </button>
              <AnimatePresence initial={false}>
                {i === j && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>
                    <div className="px-5 pb-5">
                      <img src={x.img} alt={`GoGuardian ${x.key} dashboard`} className="w-full rounded-xl" loading="lazy" />
                      <h3 className="mt-4 text-[20px] font-extrabold leading-tight tracking-[-0.02em]">{x.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-slate">{x.body}</p>
                      <a href={x.href} className="mt-3 inline-block text-[15px] font-bold text-cta">Learn more about GoGuardian {x.key} →</a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        <Reveal className="mt-10 text-[15px] font-semibold text-slate">Works across ChromeOS, Windows, macOS and iPadOS.</Reveal>
      </div>
    </section>
  );
}

/* ---------- search preview before / after ---------- */
const SERP = {
  before: { title: "GoGuardian | Engaging Digital Learning for Schools", desc: "GoGuardian empowers K-12 leaders with effective tools to create safe and engaging learning for every student." },
  after: { title: "GoGuardian | K-12 Web Filtering, Student Safety & Classroom Tools", desc: "Web filtering, classroom management and student safety on every device. GoGuardian helps over 70% of top districts create safer schools." },
};
function Search() {
  const [after, setAfter] = useState(true);
  const s = after ? SERP.after : SERP.before;
  return (
    <section id="search" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-[1fr_1.1fr] md:px-8">
        <div>
          <Reveal as="h2" className="h2 text-[clamp(2.1rem,4.6vw,3.6rem)]">Google still calls it <span className="accent text-cta">“digital learning”.</span></Reveal>
          <Reveal delay={0.06} as="p" className="mt-4 text-[17px] leading-relaxed text-slate">
            The homepage leads with safety and web filtering, but its title and share card still say “Engaging Digital Learning for Schools”. That's the line people see in search results and when the link is shared. This version uses words already on the page.
          </Reveal>
          <Reveal delay={0.1} className="mt-6 inline-flex rounded-full bg-mist p-1 text-[14px] font-bold">
            {[["Today", false], ["Suggested", true]].map(([t, v]) => (
              <button key={t} onClick={() => setAfter(v)} className={"rounded-full px-5 py-2 transition " + (after === v ? "bg-cta text-white" : "text-slate")}>{t}</button>
            ))}
          </Reveal>
        </div>
        <Reveal delay={0.08} className="rounded-3xl border border-line bg-white p-6 shadow-[0_30px_80px_-50px_rgba(12,36,80,.45)] md:p-8">
          <div className="flex items-center gap-3">
            <img src="img/logo.svg" alt="" className="h-7 w-7 rounded-full border border-line object-cover object-left p-1" />
            <div className="leading-tight"><div className="text-[14px]">GoGuardian</div><div className="text-[12px] text-slate">https://www.goguardian.com</div></div>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={after ? "a" : "b"} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <div className="mt-3 text-[20px] leading-snug text-[#1a0dab] md:text-[22px]">{s.title}</div>
              <p className="mt-1 text-[14px] leading-relaxed text-[#4d5156]">{s.desc}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-5 border-t border-line pt-4 text-[12px] text-slate">{s.title.length} characters in the title · {s.desc.length} in the description</div>
        </Reveal>
      </div>
    </section>
  );
}

function Quotes() {
  return (
    <section className="bg-mist py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal as="h2" className="h2 max-w-3xl text-[clamp(2.1rem,4.6vw,3.6rem)]">What educators say about GoGuardian</Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {QUOTES.map((x, i) => (
            <Reveal key={x.n} delay={(i % 2) * 0.06} className="flex flex-col rounded-3xl bg-white p-7">
              <p className="flex-1 text-[18px] leading-relaxed">“{x.q}”</p>
              <div className="mt-5 text-[15px]"><b>{x.n}</b><span className="text-slate"> · {x.r}</span>
                {x.fixed && <span className="ml-2 rounded-full bg-sky/15 px-2 py-0.5 text-[11px] font-bold text-cta">spelling fixed</span>}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Fixes() {
  const [v, setV] = useState(50);
  return (
    <section id="fixes" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal as="h2" className="h2 max-w-3xl text-[clamp(2.1rem,4.6vw,3.6rem)]">Three small things on the live homepage</Reveal>
        <Reveal delay={0.08} className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            ["Visitor's link is read out as Discover", "On the Visitor tab, the “Learn more” link goes to /visitor, but its screen-reader text says “Learn more about GoGuardian Discover”. A copy-paste slip that a blind visitor hears as the wrong product."],
            ["“Neosha” should be “Neosho”", "Dr. Jim Cummins' quote credits “Neosha School District”. Your own Beacon story spells the Missouri district Neosho."],
            ["Search title says “digital learning”", "The title and share card don't mention filtering, safety or classroom management, the three things the page sells first."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-3xl border border-line p-7">
              <h3 className="text-[19px] font-extrabold tracking-[-0.02em]">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate">{d}</p>
            </div>
          ))}
        </Reveal>
        <Reveal delay={0.1} as="p" className="mt-14 text-[15px] text-slate">Drag the handle. Left is goguardian.com today, right is this version.</Reveal>
        <Reveal delay={0.12} className="relative mt-4 overflow-hidden rounded-3xl border border-line">
          <img src="img/after.png" alt="Concept homepage hero" className="block w-full select-none" draggable="false" />
          <img src="img/before.png" alt="goguardian.com hero today" className="absolute inset-0 block h-full w-full select-none object-cover object-top" draggable="false" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }} />
          <div className="pointer-events-none absolute inset-y-0" style={{ left: `${v}%` }}>
            <div className="absolute inset-y-0 -ml-px w-0.5 bg-white shadow" />
            <div className="absolute top-1/2 -ml-5 -mt-5 grid h-10 w-10 place-items-center rounded-full bg-white text-navy shadow-lg">⇆</div>
          </div>
          <span className="absolute left-3 top-3 rounded-full bg-ink/85 px-3 py-1 text-[12px] font-bold text-white">Live today</span>
          <span className="absolute right-3 top-3 rounded-full bg-cta px-3 py-1 text-[12px] font-bold text-white">Concept</span>
          <input type="range" min="0" max="100" value={v} onChange={(e) => setV(+e.target.value)} aria-label="Compare before and after" className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
        </Reveal>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="px-5 pb-20 md:px-8">
      <Reveal className="hero-bg mx-auto max-w-7xl overflow-hidden rounded-[32px] px-6 py-14 text-center text-white md:py-20">
        <h2 className="h2 mx-auto max-w-3xl text-[clamp(2.2rem,5vw,4rem)]">Built by someone who <span className="accent text-periwinkle">wants</span> to build with you.</h2>
        <p className="mx-auto mt-4 max-w-xl text-[17px] text-white/80">I'm Dhruv Paleja. I applied for Software Engineer II (remote, India) at GoGuardian. I build pages like this one in React and Tailwind, and I can join immediately.</p>
        <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
          <a href="mailto:chindhru@gmail.com?subject=GoGuardian%20concept" className="flex-1 rounded-full bg-white py-4 text-[16px] font-bold text-navy transition hover:-translate-y-0.5">Write to Dhruv</a>
          <a href="https://www.goguardian.com/" className="flex-1 rounded-full border-2 border-white/30 py-4 text-[16px] font-bold transition hover:border-white">See the live site ↗</a>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 text-[14px] text-slate md:flex-row md:items-center md:justify-between md:px-8">
        <img src="img/logo.svg" alt="GoGuardian" className="h-9 w-auto self-start" />
        <p>Copy, figures, product screens, quotes and logos from goguardian.com.</p>
      </div>
      <p className="border-t border-line py-4 text-center text-[12px] text-slate">Unsolicited concept by Dhruv Paleja · not GoGuardian's official site</p>
    </footer>
  );
}

export default function App() {
  useLenis();
  return (
    <>
      <div className="bg-ink py-1.5 text-center text-[12px] font-semibold text-white/85">Concept by Dhruv Paleja · not GoGuardian's official site</div>
      <Nav />
      <main>
        <Hero />
        <Districts />
        <Scale />
        <Products />
        <Search />
        <Quotes />
        <Fixes />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
