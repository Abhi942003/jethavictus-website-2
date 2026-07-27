'use client';

import { useRef, useEffect, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Cloud,
  ShieldCheck,
  Database,
  Boxes,
  Network,
  BrainCircuit,
  Target,
  Compass,
  Rocket,
  Trophy,
  ChevronDown,
  Mail,
  Globe,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

/* --------------------------- Reusable Reveal --------------------------- */
const Reveal = ({ children, delay = 0, y = 40, className = '' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: [0.19, 1, 0.22, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* ------------------------------- NAVBAR ------------------------------- */
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-xl border-b border-neutral-200 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="container flex items-center justify-between h-20">
        <a href="#" className="flex items-center gap-2 group">
          <div className="relative w-9 h-9 rounded-md bg-royal grid place-items-center overflow-hidden">
            <span className="font-heading text-mango font-bold text-lg">J</span>
            <div className="absolute inset-0 bg-mango translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            <span className="absolute font-heading text-royal font-bold text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150">J</span>
          </div>
          <div className={`font-heading font-semibold tracking-tight text-lg ${scrolled ? 'text-royal' : 'text-white'}`}>
            JETHAVICTUS
          </div>
        </a>
        <Button className="bg-mango hover:bg-mango-deep text-royal font-semibold rounded-full px-5 h-10 shadow-none">
          Start a Mission <ArrowUpRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </motion.header>
  );
};

/* --------------------------------- HERO -------------------------------- */
const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100vh] w-full overflow-hidden">
      {/* Background Video */}
      <motion.div style={{ scale }} className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80"
          className="w-full h-full object-cover"
        >
          {/* अपना video यहाँ replace करें: /hero-video.mp4 (public folder में रखें) */}
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-a-city-11748-large.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-royal-deep/70 via-royal/60 to-royal-deep/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(15,34,90,0.65)_100%)]" />
      </motion.div>

      {/* Content */}
      <motion.div style={{ y, opacity }} className="relative z-10 h-full container flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="inline-flex items-center gap-2 self-start rounded-full border border-white/25 backdrop-blur-md bg-white/5 px-4 py-2 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-mango animate-pulse" />
          <span className="text-white/90 text-xs tracking-[0.2em] uppercase">High-Performance Tech Consulting</span>
        </motion.div>

        <div className="max-w-5xl">
          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
            className="font-heading text-white text-[13vw] md:text-[8vw] leading-[0.95] font-bold tracking-tight"
          >
            Engineered
            <br />
            for <span className="text-mango italic font-light">Victory.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-8 text-white/85 text-lg md:text-xl max-w-2xl leading-relaxed font-light"
          >
            We don&rsquo;t just consult. We conquer complexity. Precision-engineered technology
            solutions for enterprises that refuse to settle for average.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button className="bg-mango hover:bg-mango-deep text-royal-deep font-semibold rounded-full h-14 px-8 text-base group">
              Start Your Mission
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="ghost" className="text-white hover:bg-white/10 rounded-full h-14 px-6 border border-white/25">
              Explore Capabilities
            </Button>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/70"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

/* ------------------------------ MARQUEE ------------------------------ */
const Marquee = () => {
  const items = ['AI & Machine Learning', 'Cloud Architecture', 'Cybersecurity', 'Enterprise ERP', 'Blockchain', 'IoT & Data Science', 'Digital Transformation'];
  const row = [...items, ...items];
  return (
    <section className="relative bg-royal-deep py-8 border-y border-white/10 overflow-hidden">
      <div className="marquee whitespace-nowrap">
        {row.map((it, i) => (
          <div key={i} className="flex items-center gap-6 px-8 shrink-0">
            <span className="font-heading text-4xl md:text-5xl text-white/90 tracking-tight">{it}</span>
            <span className="w-3 h-3 rounded-full bg-mango" />
          </div>
        ))}
      </div>
    </section>
  );
};

/* ------------------------------ WHO WE ARE ------------------------------ */
const WhoWeAre = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const xLeft = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  const xRight = useTransform(scrollYProgress, [0, 1], ['10%', '-10%']);

  return (
    <section id="who-we-are" ref={ref} className="relative py-32 md:py-48 bg-white overflow-hidden">
      <motion.div style={{ x: xLeft }} className="pointer-events-none select-none absolute -top-6 left-0 whitespace-nowrap text-outline font-heading font-bold text-[18vw] leading-none opacity-[0.08]">
        WHO WE ARE
      </motion.div>

      <div className="container relative">
        <div className="grid md:grid-cols-12 gap-12 items-start">
          <Reveal className="md:col-span-5">
            <span className="text-mango-deep text-xs tracking-[0.3em] uppercase font-medium">01 — Who We Are</span>
            <h2 className="mt-6 font-heading text-5xl md:text-6xl font-semibold text-royal-deep leading-[1.05]">
              Strategic thinkers.<br />
              Systems architects.<br />
              <span className="italic font-light text-royal">Digital warriors.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.15} className="md:col-span-6 md:col-start-7 space-y-6">
            <p className="text-lg md:text-xl text-neutral-700 leading-relaxed">
              Jethavictus is a high-performance technology consulting firm built for organizations that refuse
              to settle for average. We craft precision-engineered solutions that solve your most complex
              technology challenges head-on.
            </p>
            <p className="text-base text-neutral-600 leading-relaxed">
              The name Jethavictus — rooted in victory — reflects our belief: every engagement we undertake is
              a mission we are determined to win, <span className="text-royal font-semibold">for you.</span>
            </p>
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-neutral-200">
              {[
                { k: '100%', v: 'Outcome-focused' },
                { k: 'Senior', v: 'Consultants only' },
                { k: 'E2E', v: 'Full ownership' },
              ].map((s) => (
                <div key={s.k}>
                  <div className="font-heading text-3xl md:text-4xl font-semibold text-royal">{s.k}</div>
                  <div className="text-xs text-neutral-500 mt-1 uppercase tracking-wider">{s.v}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      <motion.div style={{ x: xRight }} className="pointer-events-none select-none absolute -bottom-8 right-0 whitespace-nowrap font-heading font-bold text-[18vw] leading-none opacity-[0.06] text-mango-deep">
        VICTORY
      </motion.div>
    </section>
  );
};

/* ------------------------------ MISSION/VISION ------------------------------ */
const MissionVision = () => {
  return (
    <section className="relative bg-royal-deep text-white py-32 overflow-hidden noise-overlay">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-royal blur-3xl opacity-40" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-mango blur-3xl opacity-20" />
      </div>
      <div className="container relative grid md:grid-cols-2 gap-10">
        {[
          { icon: Target, tag: 'Mission', title: 'Empower enterprises with transformative technology strategies.', body: 'Driving operational excellence, competitive dominance, and long-term business growth — delivered with unwavering precision and accountability.' },
          { icon: Compass, tag: 'Vision', title: 'The most trusted, results-driven technology consulting force in the market.', body: 'Where every client engagement ends in measurable victory.' },
        ].map((m, i) => (
          <Reveal key={m.tag} delay={i * 0.15}>
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.5 }}
              className="relative rounded-2xl p-10 md:p-12 bg-white/[0.03] border border-white/10 backdrop-blur-sm h-full"
            >
              <div className="flex items-center gap-3 text-mango">
                <m.icon className="w-5 h-5" />
                <span className="text-xs tracking-[0.3em] uppercase">{m.tag}</span>
              </div>
              <h3 className="mt-6 font-heading text-3xl md:text-4xl font-medium leading-tight">{m.title}</h3>
              <p className="mt-5 text-white/70 leading-relaxed">{m.body}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

/* ------------------------------ SERVICES ------------------------------ */
const services = [
  { icon: Cpu, num: '01', title: 'Strategic IT Consulting', desc: 'Deep assessments, roadmap engineering, legacy modernization, and digital transformation.' },
  { icon: BrainCircuit, num: '02', title: 'Artificial Intelligence & ML', desc: 'AI strategy, ML pipelines, NLP, predictive analytics, and decision intelligence systems.' },
  { icon: Cloud, num: '03', title: 'Cloud Architecture & AWS', desc: 'AWS migration, multi-cloud strategy, cloud-native apps and DevOps at scale.' },
  { icon: ShieldCheck, num: '04', title: 'Cybersecurity & Risk', desc: 'Zero-trust architecture, threat modeling, compliance (SOC2, HIPAA, ISO 27001).' },
  { icon: Database, num: '05', title: 'Enterprise ERP Solutions', desc: 'End-to-end ERP: selection, configuration, migration, and managed support.' },
  { icon: Boxes, num: '06', title: 'Blockchain & Emerging Tech', desc: 'Smart contracts, enterprise chains, DApps, tokenization, and digital asset strategy.' },
  { icon: Network, num: '07', title: 'IoT & Data Science', desc: 'IoT ecosystems, edge computing, real-time analytics, forecasting, and anomaly detection.' },
];

const Services = () => {
  return (
    <section id="services" className="relative py-32 md:py-40 bg-white">
      <div className="container">
        <div className="max-w-3xl mb-20">
          <Reveal>
            <span className="text-mango-deep text-xs tracking-[0.3em] uppercase font-medium">02 — Core Services</span>
            <h2 className="mt-6 font-heading text-5xl md:text-7xl font-semibold text-royal-deep leading-[1.02]">
              Battle-tested capabilities for <span className="italic font-light">high-stakes</span> environments.
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {services.map((s, i) => (
           <Reveal key={s.num} delay={i * 0.05}>
           <motion.div
            whileHover={{
            y: -8,
            scale: 1.02,
            }}
            transition={{ duration: 0.35 }}
            className="group h-full rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm hover:shadow-2xl hover:border-mango transition-all duration-500"
  >
    {/* Number & Icon */}
    <div className="flex items-center justify-between mb-8">
      <span className="text-mango font-semibold text-sm">
        {s.num}
      </span>

      <s.icon className="w-10 h-10 text-royal group-hover:text-mango transition-colors duration-300" />
    </div>

    {/* Title */}
    <h3 className="font-heading text-3xl font-semibold text-royal-deep leading-tight mb-5">
      {s.title}
    </h3>

    {/* Description */}
    <p className="text-neutral-600 leading-7 text-base">
      {s.desc}
    </p>
  </motion.div>
</Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ------------------------------ APPROACH ------------------------------ */
const Approach = () => {
  const steps = [
    { icon: Compass, tag: 'Discover', desc: 'Deep-dive into your business, technology, and competitive landscape.' },
    { icon: Target, tag: 'Design', desc: 'Architect a precision solution tailored to your exact requirements.' },
    { icon: Rocket, tag: 'Deploy', desc: 'Execute with senior-level rigor, agile velocity, and zero shortcuts.' },
    { icon: Trophy, tag: 'Deliver', desc: 'Measure outcomes, optimize continuously, and own the results.' },
  ];

  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const lineProgress = useSpring(useTransform(scrollYProgress, [0.1, 0.9], [0, 1]), { stiffness: 80, damping: 20 });

  return (
    <section id="approach" ref={ref} className="relative py-32 md:py-40 bg-neutral-50">
      <div className="container">
        <div className="max-w-3xl mb-20">
          <Reveal>
            <span className="text-mango-deep text-xs tracking-[0.3em] uppercase font-medium">03 — Our Approach</span>
            <h2 className="mt-6 font-heading text-5xl md:text-7xl font-semibold text-royal-deep leading-[1.02]">
              A disciplined, battle-tested <span className="italic font-light">delivery model.</span>
            </h2>
          </Reveal>
        </div>

        <div className="relative">
          <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-neutral-200" />
          <motion.div
            style={{ scaleY: lineProgress }}
            className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px origin-top gradient-royal-mango"
          />
          <div className="space-y-16 md:space-y-24">
            {steps.map((s, i) => (
              <Reveal key={s.tag} delay={i * 0.1}>
                <div className={`relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center`}>
                  <div
                    className={`pl-16 md:pl-0 ${
                    i % 2 === 0
                    ? 'md:col-start-1 md:pr-16 md:text-right'
                    : 'md:col-start-2 md:pl-16 md:text-left'
                     }`}
                >
                    <div className={`inline-flex items-center gap-3 text-mango-deep ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                      <span className="font-heading text-6xl md:text-7xl font-bold text-royal opacity-20">0{i + 1}</span>
                      <s.icon className="w-6 h-6" />
                    </div>
                    <h3 className="mt-4 font-heading text-3xl md:text-4xl font-semibold text-royal-deep">{s.tag}</h3>
                    <p className="mt-3 text-neutral-600 leading-relaxed max-w-md md:inline-block">{s.desc}</p>
                  </div>
                  <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-mango ring-4 ring-white shadow-lg" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------ INDUSTRIES ------------------------------ */
const Industries = () => {
  const list = [
    'Financial Services & Banking',
    'Healthcare & Life Sciences',
    'Energy & Utilities',
    'Retail & E-Commerce',
    'Manufacturing & Supply Chain',
    'Technology & SaaS',
    'Government & Public Sector',
  ];
  return (
    <section id="industries" className="relative py-32 bg-white">
      <div className="container grid md:grid-cols-12 gap-12">
        <Reveal className="md:col-span-4">
          <span className="text-mango-deep text-xs tracking-[0.3em] uppercase font-medium">04 — Industries</span>
          <h2 className="mt-6 font-heading text-5xl md:text-6xl font-semibold text-royal-deep leading-[1.05]">
            Where we <span className="italic font-light">win.</span>
          </h2>
        </Reveal>
        <div className="md:col-span-8 grid sm:grid-cols-2 gap-x-8">
          {list.map((it, i) => (
            <Reveal key={it} delay={i * 0.05}>
              <div className="group flex items-center justify-between py-6 border-b border-neutral-200 hover:border-mango transition-colors">
                <div className="flex items-center gap-4">
                  <span className="font-heading text-sm text-neutral-400">0{i + 1}</span>
                  <span className="font-heading text-xl md:text-2xl text-royal-deep">{it}</span>
                </div>
                <ArrowUpRight className="w-5 h-5 text-neutral-400 group-hover:text-mango-deep group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ------------------------------- CTA ------------------------------- */
const CTA = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 1.05]);

  return (
    <section id="contact" ref={ref} className="relative py-32 md:py-40 bg-white overflow-hidden">
      <motion.div
        style={{ scale }}
        className="container relative rounded-3xl gradient-royal-mango px-8 md:px-16 py-20 md:py-32 overflow-hidden noise-overlay"
      >
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-white/10 blur-3xl" />
        <Reveal>
          <span className="text-white/80 text-xs tracking-[0.3em] uppercase">Ready to Win?</span>
          <h2 className="mt-6 font-heading text-6xl md:text-8xl font-bold text-white leading-[0.95]">
            Let&rsquo;s build something<br />
            <span className="italic font-light">unstoppable</span> together.
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button className="bg-white text-royal-deep hover:bg-mango hover:text-royal-deep rounded-full h-14 px-8 font-semibold text-base group">
              <Mail className="w-4 h-4 mr-2" /> hello@jethavictus.com
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="ghost" className="text-white hover:bg-white/10 rounded-full h-14 px-6 border border-white/40">
              <Globe className="w-4 h-4 mr-2" /> www.jethavictus.com
            </Button>
          </div>
        </Reveal>
      </motion.div>
    </section>
  );
};

/* ------------------------------- FOOTER ------------------------------- */
const Footer = () => (
  <footer className="bg-royal-deep text-white/70 py-12">
    <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="font-heading text-white text-lg">JETHAVICTUS<span className="text-mango">.</span></div>
      <div className="text-xs tracking-wider">© {new Date().getFullYear()} Jethavictus Solutions. Engineered for Victory.</div>
    </div>
  </footer>
);

/* ------------------------------- APP ------------------------------- */
const App = () => {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Marquee />
      <WhoWeAre />
      <MissionVision />
      <Services />
      <Approach />
      <Industries />
      <CTA />
      <Footer />
    </main>
  );
};

export default App;