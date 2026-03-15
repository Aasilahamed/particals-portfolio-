import React, { useState, useEffect, useRef } from 'react';
import SoundController from './components/SoundController.tsx';
import MeteorTransition from './components/MeteorTransition.tsx';
import FogCanvas from './components/FogCanvas.tsx';
import RingCanvas from './components/RingCanvas.tsx';
import CustomCursor from './components/ui/CustomCursor.tsx';
import Lenis from 'lenis';
import { LenisInstance } from './types.ts';
import { motion } from 'framer-motion';
import { DEFAULT_NAME } from './constants.ts';

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const scaleIn = {
  hidden: { scale: 0.9, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } }
};

const ContentBlock: React.FC<{ isClone?: boolean }> = ({ isClone = false }) => (
  <>
    {/* HERO SPACER - Keeps hero visible for a while */}
    <section className="h-[120vh] w-full pointer-events-none" />

    {/* SECTION 2: THE WARP ZONE */}
    <section className="h-[250vh] relative flex items-center justify-center sticky-container" data-id="warp-zone">
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center z-20 space-y-8 mix-blend-difference"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-sm font-display font-black uppercase tracking-[1em] text-white/50 animate-pulse"
          >
            Accelerating
          </motion.h2>
          <motion.div
            variants={scaleIn}
            className="w-[1px] h-32 bg-gradient-to-b from-transparent via-white to-transparent mx-auto"
          ></motion.div>
        </motion.div>
      </div>
    </section>

    {/* SECTION 3: RINGS ORBIT */}
    <div className="h-[250vh] relative rings-trigger" data-id="rings-trigger">
      <section className="sticky top-0 h-screen flex items-center justify-center pointer-events-none">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center z-20 rings-content mix-blend-difference"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-xs font-bold uppercase tracking-[1.5em] text-white/60 mb-8 font-sans"
          >
            Destination Reached
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-6xl md:text-9xl font-display font-black uppercase tracking-tighter max-w-5xl px-8 leading-none rings-text"
          >
            ORBITAL <br /> STABILITY
          </motion.p>
        </motion.div>
      </section>
    </div>

    {/* INTRO NEXUS */}
    <section className="h-[80vh] flex flex-col justify-end p-8 md:p-12 z-20 relative" data-id="nexus">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
        variants={staggerContainer}
        className="max-w-xl space-y-8"
      >
        <motion.div variants={fadeInUp} className="w-24 h-[1px] bg-white/60"></motion.div>
        <motion.p variants={fadeInUp} className="text-lg md:text-xl font-sans font-light uppercase tracking-[0.1em] leading-loose text-white/90">
          Synthesizing digital experiences where precision meets the ethereal. Specialized in WebGL, Motion, and High-Performance Interfaces.
        </motion.p>
      </motion.div>
    </section>

    {/* MANIFESTO / ABOUT */}
    <section className="h-[180vh] relative bg-neutral-950 text-white" data-id="manifesto">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute whitespace-nowrap text-[30vw] font-display font-black uppercase tracking-tighter opacity-[0.03] select-none pointer-events-none"
        >
          EVOLUTION
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative z-20 max-w-6xl px-8 text-center space-y-24"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-7xl font-display font-black uppercase tracking-tight leading-[1.1]"
          >
            do not just build websites.<br />
            We sculpt <span className="text-amber-500">interactive singularities</span>.
          </motion.h2>

          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-12"
          >
            {[
              { label: 'WebGL', val: 'Three.js / R3F' },
              { label: 'Motion', val: 'GSAP / Framer' },
              { label: 'Framework', val: 'React / Next' },
              { label: 'Style', val: 'Tailwind / CSS' }
            ].map((item) => (
              <motion.div variants={fadeInUp} key={item.label} className="text-center group cursor-pointer">
                <div className="text-[10px] font-black tracking-[0.3em] uppercase text-white/40 mb-3 font-sans">{item.label}</div>
                <div className="text-lg font-bold tracking-widest group-hover:text-amber-400 transition-colors font-display">{item.val}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>

    {/* SELECTED WORKS */}
    <section className="min-h-screen bg-neutral-100 text-black p-8 md:p-24 flex flex-col justify-between relative z-30" data-id="grid">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-col md:flex-row justify-between items-end mb-32"
      >
        <motion.h3 variants={fadeInUp} className="text-6xl md:text-[12rem] font-display font-black tracking-tighter leading-[0.8] text-neutral-900">
          SELECTED<br />WORKS
        </motion.h3>
        <motion.div variants={fadeInUp} className="text-right mt-8 md:mt-0">
          <p className="text-sm font-bold uppercase tracking-[0.3em] opacity-40 font-sans">Archive 2024-2025</p>
        </motion.div>
      </motion.div>

      <div className="w-full h-[1px] bg-black/10 mb-24"></div>

      <div className="space-y-32">
        {[
          { id: '01', title: 'Velvet Capital', cat: 'DeFi / Web3', desc: 'Institutional-grade DeFi operating system.' },
          { id: '02', title: 'Neon Nexus', cat: 'Immersive / WebGL', desc: 'A cybernetic visual experience.' },
          { id: '03', title: 'Aura Systems', cat: 'E-Commerce', desc: 'Next-gen retail interface.' }
        ].map((project, i) => (
          <motion.div
            key={project.id}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="group cursor-pointer flex flex-col md:flex-row gap-8 md:gap-24 items-start border-b border-black/10 pb-24"
          >
            <div className="w-full md:w-1/2 aspect-[16/10] bg-neutral-200 overflow-hidden relative">
              <div className="absolute inset-0 bg-neutral-300 group-hover:scale-105 transition-transform duration-1000 ease-out"></div>
              {/* Noise Overlay */}
              <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-cover"></div>

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-black -rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2 flex flex-col justify-between h-full pt-4">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <span className="text-sm font-black text-amber-600 uppercase tracking-widest font-sans">{project.id}</span>
                  <span className="text-sm font-bold text-black/40 uppercase tracking-widest font-sans">{project.cat}</span>
                </div>
                <h4 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter text-neutral-900 group-hover:text-amber-600 transition-colors duration-300">{project.title}</h4>
                <p className="text-lg font-medium leading-relaxed max-w-sm text-black/60 font-sans">{project.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>

    {/* FOOTER */}
    <section className="h-screen flex flex-col items-center justify-between text-center p-12 bg-black text-white relative z-40" data-id="contact">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="flex-1 flex flex-col justify-center items-center space-y-12 w-full"
      >
        <motion.h4 variants={fadeInUp} className="text-sm font-bold uppercase tracking-[1em] text-white/30 font-sans">Availability: Open</motion.h4>
        <motion.a
          variants={fadeInUp}
          href="mailto:hello@asil.core"
          className="w-full text-[12vw] leading-none font-display font-black uppercase tracking-tighter hover:text-amber-500 transition-colors duration-300 block mix-blend-difference"
        >
          LET'S TALK
        </motion.a>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="w-full flex justify-between items-end border-t border-white/10 pt-8"
      >
        <div className="text-left space-y-2">
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-50 font-sans">S Aasil Ahamed</p>
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-50 font-sans">Full Stack Creative</p>
        </div>
        <div className="flex space-x-8">
          {['LinkedIn', 'Twitter', 'GitHub', 'Behance'].map(link => (
            <a key={link} href="#" className="text-[10px] font-bold uppercase tracking-[0.3em] hover:text-white hover:underline transition-all opacity-60 hover:opacity-100 font-sans">
              {link}
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  </>
);

const App: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isHeroActive, setIsHeroActive] = useState(true);
  const [isRingsActive, setIsRingsActive] = useState(false);
  const [ringsProgress, setRingsProgress] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<LenisInstance | null>(null);
  const blockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    }) as unknown as LenisInstance;

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Infinite Loop Logic
    const handleScroll = (e: any) => {
      const { scroll, velocity } = e;

      const blockHeight = blockRef.current?.offsetHeight || 0;
      if (!blockHeight) return;

      // Teleportation for infinite scroll
      if (scroll >= blockHeight) {
        lenis.scrollTo(scroll - blockHeight, { immediate: true });
      } else if (scroll <= 0 && velocity < 0) {
        lenis.scrollTo(scroll + blockHeight, { immediate: true });
      }

      const progress = (scroll % blockHeight) / blockHeight;
      setScrollProgress(progress);
    };

    lenis.on('scroll', handleScroll);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Visual Updates
  useEffect(() => {
    const updateVisuals = () => {
      if (!lenisRef.current) return;
      const scroll = lenisRef.current.scroll;

      setIsHeroActive(scroll < window.innerHeight * 0.5);

      const triggers = document.querySelectorAll('.rings-trigger');
      const winHeight = window.innerHeight;
      let activeRingsFound = false;

      triggers.forEach((trigger) => {
        const rect = trigger.getBoundingClientRect();
        if (rect.top < winHeight && rect.bottom > 0) {
          const triggerHeight = winHeight * 4;
          const progress = Math.max(0, Math.min(1, -rect.top / (triggerHeight - winHeight)));
          setRingsProgress(progress);
          activeRingsFound = true;
          setIsRingsActive(true);

          const textInfo = trigger.querySelector('.rings-text');
          if (textInfo) {
            textInfo.textContent = progress < 0.35 ? "Summoning Energy" : progress > 0.75 ? "Dispersion Protocol" : "The Core Aligned";
          }
        }
      });

      if (!activeRingsFound) setIsRingsActive(false);

      const manifestos = document.querySelectorAll('.manifesto-bg-text');
      manifestos.forEach((el) => {
        const rect = el.parentElement?.getBoundingClientRect();
        if (rect) {
          const p = (window.innerHeight - rect.top) / window.innerHeight;
          (el as HTMLElement).style.transform = `translateX(${(0.5 - p * 0.5) * 50}%)`;
        }
      });
    };

    const interval = setInterval(updateVisuals, 16);
    return () => clearInterval(interval);
  }, []);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full bg-black text-white selection:bg-amber-500 selection:text-black min-h-screen font-sans" ref={scrollRef}>
      <CustomCursor />

      {/* PRELOADER */}
      <div className={`preloader ${!isLoading ? 'loaded' : ''}`}>
        <div className="flex flex-col items-center space-y-6">
          <div className="text-xs font-black tracking-[0.6em] uppercase animate-pulse">Initializing Core</div>
          <div className="w-64 h-[1px] bg-white/10 overflow-hidden relative">
            <div className={`absolute inset-0 bg-white transition-all duration-[2000ms] ease-out ${!isLoading ? 'translate-x-full' : '-translate-x-full'}`}></div>
            <div className={`h-full bg-white transition-all duration-[2000ms] ease-out ${!isLoading ? 'w-full' : 'w-0'}`}></div>
          </div>
        </div>
      </div>

      <MeteorTransition scrollProgress={scrollProgress} />
      <SoundController scrollProgress={scrollProgress} />

      {/* BACKGROUND LAYERS */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <FogCanvas
          text={DEFAULT_NAME}
          scrollProgress={scrollProgress}
          isActive={isHeroActive}
        />
        <RingCanvas
          scrollProgress={ringsProgress}
          isActive={isRingsActive}
        />
      </div>

      {/* NAVIGATION */}
      <nav className="fixed top-0 left-0 w-full z-[100] px-8 py-10 flex justify-between items-center pointer-events-none">
        <div
          className="flex items-center space-x-4 pointer-events-auto group cursor-pointer"
          onClick={() => lenisRef.current?.scrollTo(0)}
        >
          <div className="w-10 h-10 flex items-center justify-center border border-white/20 rounded-full overflow-hidden relative bg-black/50 backdrop-blur-md">
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            <div className="w-1.5 h-1.5 bg-white group-hover:bg-black rounded-full relative z-10"></div>
          </div>
          <span className="text-[10px] font-bold tracking-[0.4em] uppercase mix-blend-difference font-display">Aasil Ahamed</span>
        </div>
      </nav>

      <main className="relative z-10 w-full">
        {/* CONTENT LAYERS - 2x Clone for Infinite Scroll */}
        <div ref={blockRef} className="relative w-full">
          <ContentBlock />
        </div>
        <div className="relative w-full">
          <ContentBlock isClone />
        </div>
      </main>
    </div>
  );
};

export default App;
