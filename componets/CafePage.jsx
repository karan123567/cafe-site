"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─── Tokens ───────────────────────────────────────────────────────────────────
const C = {
  bg:      "#0C0A08",
  bgSoft:  "#131109",
  surface: "#1A1612",
  amber:   "#D4883A",
  amberLt: "#F0B972",
  amberDk: "#8B5520",
  cream:   "#F2EAD8",
  muted:   "rgba(242,234,216,0.5)",
  faint:   "rgba(242,234,216,0.18)",
  serif:   "'Playfair Display', Georgia, serif",
  sans:    "'DM Sans', sans-serif",
};

// ─── Menu data ────────────────────────────────────────────────────────────────
const MENU = [
  { id:1, cat:"Espresso",  name:"Signature Black",      desc:"Single origin Ethiopia, 18g, 28s pull",     price:"£3.80", note:"Bold" },
  { id:2, cat:"Espresso",  name:"Oat Flat White",        desc:"Double ristretto, velvety oat microfoam",   price:"£4.20", note:"Smooth" },
  { id:3, cat:"Specialty", name:"Maple Latte",           desc:"House maple syrup, cinnamon, whole milk",   price:"£4.80", note:"Sweet" },
  { id:4, cat:"Specialty", name:"Cold Brew Tonic",       desc:"18hr cold brew, elderflower tonic, lime",  price:"£5.20", note:"Fresh" },
  { id:5, cat:"Pour Over", name:"Kenya AA",              desc:"Blackcurrant & citrus, V60 method",         price:"£5.50", note:"Bright" },
  { id:6, cat:"Pour Over", name:"Guatemala Huehue",     desc:"Dark chocolate, brown sugar, chemex",       price:"£5.50", note:"Rich" },
];

const STEPS = [
  { n:"01", title:"Source", body:"We travel to origin farms in Ethiopia, Kenya and Guatemala, tasting lots before buying." },
  { n:"02", title:"Roast",  body:"Roasted in-house every Tuesday and Friday. Light to medium profiles that honour the bean." },
  { n:"03", title:"Brew",   body:"Every cup made to order. We weigh every shot, calibrate every grinder, every single day." },
];

// ─── Animated coffee cup SVG ──────────────────────────────────────────────────
function CoffeeCup() {
  const steamRef  = useRef(null);
  const liquidRef = useRef(null);
  const cupRef    = useRef(null);
  const glowRef   = useRef(null);

  useEffect(() => {
    // Steam wisps infinite loop
    gsap.to(".steam-path", {
      y: -18,
      opacity: 0,
      stagger: { each: 0.4, repeat: -1, yoyo: false },
      duration: 2.2,
      ease: "power1.inOut",
    });

    // Liquid shimmer
    gsap.to(liquidRef.current, {
      opacity: 0.7,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // Subtle cup breathe
    gsap.to(cupRef.current, {
      scale: 1.012,
      duration: 3.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      transformOrigin: "center center",
    });

    // Glow pulse
    gsap.to(glowRef.current, {
      opacity: 0.55,
      scale: 1.08,
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      transformOrigin: "center center",
    });
  }, []);

  return (
    <svg
      ref={cupRef}
      viewBox="0 0 320 380"
      width="320"
      height="380"
      style={{ overflow: "visible" }}
    >
      {/* Glow halo */}
      <ellipse
        ref={glowRef}
        cx="160" cy="270"
        rx="110" ry="40"
        fill={C.amber}
        opacity="0.35"
        style={{ filter: "blur(28px)" }}
      />

      {/* Saucer shadow */}
      <ellipse cx="160" cy="310" rx="90" ry="12"
        fill="#000" opacity="0.45" style={{ filter: "blur(10px)" }}/>

      {/* Saucer */}
      <ellipse cx="160" cy="305" rx="88" ry="11" fill="#2A2318" stroke={C.amberDk} strokeWidth="0.8"/>
      <ellipse cx="160" cy="303" rx="68" ry="7" fill="#221D14" stroke={C.amberDk} strokeWidth="0.5" opacity="0.6"/>

      {/* Cup body */}
      <path
        d="M90 230 Q86 295 110 302 L210 302 Q234 295 230 230 Z"
        fill="#1E1811"
        stroke={C.amber}
        strokeWidth="1.2"
      />
      {/* Cup body inner shade */}
      <path
        d="M96 235 Q93 292 115 299 L205 299 Q227 292 224 235 Z"
        fill="#171210"
        opacity="0.6"
      />

      {/* Liquid surface */}
      <ellipse ref={liquidRef} cx="160" cy="232" rx="68" ry="10"
        fill={C.amber} opacity="0.82"/>
      {/* Crema ring */}
      <ellipse cx="160" cy="232" rx="68" ry="10"
        fill="none" stroke={C.amberLt} strokeWidth="1.5" opacity="0.5"/>
      {/* Latte art — simple heart */}
      <path
        d="M160 242 Q148 234 148 227 Q148 221 154 221 Q157 221 160 225 Q163 221 166 221 Q172 221 172 227 Q172 234 160 242Z"
        fill={C.cream}
        opacity="0.28"
      />

      {/* Cup rim ellipse */}
      <ellipse cx="160" cy="232" rx="70" ry="11"
        fill="none" stroke={C.amber} strokeWidth="1.8" opacity="0.9"/>
      <ellipse cx="160" cy="232" rx="70" ry="11"
        fill="#211A11" opacity="0.4"/>

      {/* Handle */}
      <path
        d="M229 250 Q258 250 258 268 Q258 286 229 286"
        fill="none"
        stroke={C.amber}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M229 250 Q252 250 252 268 Q252 286 229 286"
        fill="none"
        stroke="#1E1811"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Cup highlight */}
      <path d="M100 240 Q98 270 108 290" stroke={C.amberLt} strokeWidth="1.2"
        fill="none" opacity="0.25" strokeLinecap="round"/>

      {/* Steam wisps */}
      <g ref={steamRef}>
        <path className="steam-path" d="M135 225 Q130 210 135 200 Q140 190 135 178"
          stroke={C.amberLt} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6"/>
        <path className="steam-path" d="M160 222 Q155 207 160 196 Q165 185 160 173"
          stroke={C.amberLt} strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.75"
          style={{ animationDelay: "0.4s" }}/>
        <path className="steam-path" d="M185 225 Q180 210 185 200 Q190 190 185 178"
          stroke={C.amberLt} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6"
          style={{ animationDelay: "0.8s" }}/>
      </g>

      {/* Decorative ring around cup */}
      <circle cx="160" cy="268" r="96"
        fill="none" stroke={C.amber} strokeWidth="0.4" opacity="0.18"
        strokeDasharray="4 6"/>
      <circle cx="160" cy="268" r="108"
        fill="none" stroke={C.amber} strokeWidth="0.3" opacity="0.1"
        strokeDasharray="2 8"/>
    </svg>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const NAV = ["Story", "Menu", "Process", "Visit"];

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
          height: 70, padding: "0 clamp(20px,5vw,64px)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          background: scrolled ? "rgba(12,10,8,0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? `1px solid ${C.faint}` : "none",
          transition: "all 0.5s",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <span style={{ fontFamily: C.serif, fontSize: "clamp(16px,2vw,20px)", fontWeight: 700, color: C.cream, letterSpacing: "0.06em" }}>
            Volta <em style={{ color: C.amber, fontStyle: "italic" }}>Café</em>
          </span>
          <span style={{ fontFamily: C.sans, fontSize: "8px", letterSpacing: "0.28em", textTransform: "uppercase", color: C.amberDk }}>
            Specialty Coffee
          </span>
        </div>

        {/* Desktop links */}
        <div className="nav-links" style={{ display: "flex", gap: "clamp(24px,3vw,44px)" }}>
          {NAV.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`}
              style={{ fontFamily: C.sans, fontSize: "11px", fontWeight: 400, letterSpacing: "0.16em", textTransform: "uppercase", color: C.muted, textDecoration: "none", transition: "color 0.25s" }}
              onMouseEnter={e => e.currentTarget.style.color = C.amber}
              onMouseLeave={e => e.currentTarget.style.color = C.muted}
            >{l}</a>
          ))}
        </div>

        {/* Book CTA */}
        <motion.a href="#visit" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
          className="nav-cta"
          style={{ fontFamily: C.sans, fontSize: "10px", fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", padding: "10px 24px", background: C.amber, color: C.bg, borderRadius: 2, textDecoration: "none" }}>
          Book a Table
        </motion.a>

        {/* Hamburger */}
        <button className="hamburger" onClick={() => setOpen(true)}
          style={{ display: "none", background: "none", border: "none", cursor: "pointer", flexDirection: "column", gap: 5, padding: 4 }}>
          {[0, 1, 2].map(i => (
            <span key={i} style={{ display: "block", width: i === 1 ? 16 : 24, height: 1, background: C.cream, marginLeft: i === 1 ? "auto" : 0 }}/>
          ))}
        </button>
      </motion.nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div key="mob" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
            style={{ position: "fixed", inset: 0, background: "rgba(12,10,8,0.98)", zIndex: 300, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32, backdropFilter: "blur(16px)" }}>
            <button onClick={() => setOpen(false)}
              style={{ position: "absolute", top: 24, right: 24, background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", gap: 5 }}>
              <span style={{ width: 24, height: 1, background: C.amber, display: "block", transform: "rotate(45deg) translateY(3px)" }}/>
              <span style={{ width: 24, height: 1, background: C.amber, display: "block", transform: "rotate(-45deg) translateY(-3px)" }}/>
            </button>
            <div style={{ fontFamily: C.serif, fontSize: 26, color: C.cream }}>
              Volta <em style={{ color: C.amber }}>Café</em>
            </div>
            {NAV.map((l, i) => (
              <motion.a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 * i }}
                style={{ fontFamily: C.serif, fontSize: 38, fontWeight: 400, color: C.cream, textDecoration: "none" }}
                onMouseEnter={e => e.currentTarget.style.color = C.amber}
                onMouseLeave={e => e.currentTarget.style.color = C.cream}
              >{l}</motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
  const ref    = useRef(null);
  const bgRef  = useRef(null);
  const txtLRef = useRef(null);
  const txtRRef = useRef(null);
  const cupWrap = useRef(null);
  const tagRef  = useRef(null);
  const scrollRef = useRef(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const cupY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const bgY  = useTransform(scrollYProgress, [0, 1], [0, 100]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set([txtLRef.current, txtRRef.current, tagRef.current, scrollRef.current], { opacity: 0 });
      gsap.set(txtLRef.current, { x: -60 });
      gsap.set(txtRRef.current, { x: 60 });
      gsap.set(tagRef.current, { y: 20 });
      gsap.set(cupWrap.current, { scale: 0.6, opacity: 0, rotation: -12 });

      const tl = gsap.timeline({ delay: 0.3 });
      tl.to(cupWrap.current, { scale: 1, opacity: 1, rotation: 0, duration: 1.6, ease: "back.out(1.4)" })
        .to(txtLRef.current,  { x: 0, opacity: 1, duration: 0.9, ease: "power3.out" }, "<0.3")
        .to(txtRRef.current,  { x: 0, opacity: 1, duration: 0.9, ease: "power3.out" }, "<0.1")
        .to(tagRef.current,   { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }, "<0.2")
        .to(scrollRef.current,{ opacity: 1, duration: 0.5 }, "<0.3");
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} style={{ position: "relative", height: "100svh", minHeight: 700, overflow: "hidden", background: C.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>

      {/* Radial bg glow */}
      <motion.div style={{ y: bgY, position: "absolute", inset: 0, zIndex: 0,
        background: `radial-gradient(ellipse 60% 55% at 50% 60%, rgba(212,136,58,0.13) 0%, transparent 70%)`,
        pointerEvents: "none" }}/>

      {/* Grain texture */}
      <div style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none", opacity: 0.3,
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E\")" }}/>

      {/* Decorative circles */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 480, height: 480, borderRadius: "50%", border: `1px solid ${C.faint}`, zIndex: 1, pointerEvents: "none" }}/>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 640, height: 640, borderRadius: "50%", border: `1px solid rgba(212,136,58,0.07)`, zIndex: 1, pointerEvents: "none" }}/>

      {/* Main 3-column layout */}
      <div style={{ position: "relative", zIndex: 10, display: "flex", alignItems: "center", justifyContent: "center", gap: "clamp(24px,4vw,64px)", padding: "0 clamp(20px,5vw,64px)", width: "100%", maxWidth: 1200 }}>

        {/* Left text */}
        <div ref={txtLRef} className="hero-left" style={{ flex: "0 0 clamp(160px,28vw,320px)", textAlign: "right" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 20, justifyContent: "flex-end" }}>
            <span style={{ fontFamily: C.sans, fontSize: "10px", fontWeight: 500, letterSpacing: "0.22em", textTransform: "uppercase", color: C.amber }}>Est. 2019</span>
            <span style={{ display: "block", width: 28, height: 1, background: C.amber }}/>
          </div>
          <h1 style={{ fontFamily: C.serif, fontSize: "clamp(32px,4vw,58px)", fontWeight: 700, color: C.cream, lineHeight: 1.05, margin: "0 0 20px", letterSpacing: "-0.01em" }}>
            Where every<br/><em style={{ fontStyle: "italic", color: C.amberLt }}>cup</em><br/>matters
          </h1>
          <p style={{ fontFamily: C.sans, fontSize: "clamp(12px,1.2vw,14px)", fontWeight: 300, lineHeight: 1.8, color: C.muted, margin: 0 }}>
            Specialty coffee roasted in-house. Sourced direct from farms we trust.
          </p>
        </div>

        {/* Centre cup */}
        <motion.div ref={cupWrap} style={{ y: cupY, flex: "0 0 auto", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <CoffeeCup />
        </motion.div>

        {/* Right text */}
        <div ref={txtRRef} className="hero-right" style={{ flex: "0 0 clamp(160px,28vw,320px)" }}>
          {[["4.9★", "2,600+ guests"], ["18h", "Cold brew steep"], ["100%", "Direct trade"]].map(([v, l]) => (
            <div key={l} style={{ marginBottom: 28, paddingBottom: 28, borderBottom: `1px solid ${C.faint}` }}>
              <div style={{ fontFamily: C.serif, fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: C.amber, lineHeight: 1 }}>{v}</div>
              <div style={{ fontFamily: C.sans, fontSize: "10px", fontWeight: 400, color: C.muted, marginTop: 6, letterSpacing: "0.07em" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom tag line */}
      <div ref={tagRef} style={{ position: "absolute", bottom: 80, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 10 }}>
        <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
          <span style={{ display: "block", width: 48, height: 1, background: C.amberDk }}/>
          <span style={{ fontFamily: C.sans, fontSize: "10px", letterSpacing: "0.28em", textTransform: "uppercase", color: C.amberDk }}>
            Notting Hill · Open 7AM – 8PM
          </span>
          <span style={{ display: "block", width: 48, height: 1, background: C.amberDk }}/>
        </div>
      </div>

      {/* Scroll hint */}
      <div ref={scrollRef} style={{ position: "absolute", bottom: 28, left: "clamp(24px,5vw,64px)", zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <div style={{ width: 1, height: 36, background: `linear-gradient(to bottom, ${C.amber}, transparent)` }}/>
        <div style={{ width: 4, height: 4, borderRadius: "50%", background: C.amber, animation: "bounce 1.8s ease-in-out infinite" }}/>
      </div>

      {/* CTAs */}
      <div style={{ position: "absolute", bottom: 28, right: "clamp(24px,5vw,64px)", zIndex: 10, display: "flex", gap: 12 }}>
        <motion.a href="#menu" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
          style={{ fontFamily: C.sans, fontSize: "10px", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", padding: "10px 24px", background: C.amber, color: C.bg, borderRadius: 2, textDecoration: "none" }}>
          View Menu
        </motion.a>
        <motion.a href="#story" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
          style={{ fontFamily: C.sans, fontSize: "10px", fontWeight: 400, letterSpacing: "0.14em", textTransform: "uppercase", padding: "9px 24px", border: `1px solid rgba(212,136,58,0.4)`, color: C.amberLt, borderRadius: 2, textDecoration: "none" }}>
          Our Story
        </motion.a>
      </div>
    </section>
  );
}

// ─── MARQUEE ──────────────────────────────────────────────────────────────────
function Marquee() {
  const items = ["Specialty Coffee", "Direct Trade", "In-house Roastery", "V60 & Chemex", "Cold Brew", "Seasonal Blends", "Latte Art", "Single Origin"];
  return (
    <div style={{ overflow: "hidden", borderTop: `1px solid ${C.faint}`, borderBottom: `1px solid ${C.faint}`, background: C.surface, padding: "14px 0" }}>
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, ease: "linear", repeat: Infinity }}
        style={{ display: "flex", gap: 48, whiteSpace: "nowrap", width: "200%" }}
      >
        {[...items, ...items].map((item, i) => (
          <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 16 }}>
            <span style={{ display: "block", width: 5, height: 5, borderRadius: "50%", background: C.amber, flexShrink: 0 }}/>
            <span style={{ fontFamily: C.sans, fontSize: "11px", fontWeight: 400, letterSpacing: "0.18em", textTransform: "uppercase", color: C.muted }}>{item}</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// ─── STORY ────────────────────────────────────────────────────────────────────
function Story() {
  const ref   = useRef(null);
  const imgR  = useRef(null);
  const txtR  = useRef(null);
  const numR  = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(imgR.current, { x: -60, opacity: 0, duration: 1.3, ease: "power3.out", scrollTrigger: { trigger: imgR.current, start: "top 82%" } });
      gsap.from(txtR.current.children, { y: 40, opacity: 0, stagger: 0.12, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: txtR.current, start: "top 80%" } });
      gsap.from(numR.current, { scale: 0.4, opacity: 0, duration: 1.3, ease: "back.out(1.7)", scrollTrigger: { trigger: numR.current, start: "top 88%" } });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="story" ref={ref} style={{ background: C.bgSoft, padding: "clamp(72px,10vw,130px) clamp(24px,6vw,80px)", overflow: "hidden" }}>
      <div style={{ display: "flex", gap: "clamp(40px,7vw,100px)", alignItems: "center", flexWrap: "wrap", maxWidth: 1200, margin: "0 auto" }}>

        {/* Image placeholder (rich dark gradient) */}
        <div ref={imgR} style={{ flex: "0 0 clamp(260px,38vw,460px)", position: "relative" }}>
          <div style={{ borderRadius: 4, overflow: "hidden", boxShadow: "0 40px 90px rgba(0,0,0,0.5)", aspectRatio: "4/5", background: `linear-gradient(145deg, #2A1D10, #0C0A08)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {/* SVG coffee beans illustration */}
            <svg viewBox="0 0 300 380" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
              {/* Background texture rings */}
              {[60,90,120,150,180].map((r,i) => (
                <circle key={i} cx="150" cy="190" r={r} fill="none" stroke={C.amber} strokeWidth="0.3" opacity={0.08 + i*0.02}/>
              ))}
              {/* Large central bean */}
              <ellipse cx="150" cy="190" rx="55" ry="70" fill="#1E1510" stroke={C.amber} strokeWidth="1.2" opacity="0.9"/>
              <path d="M150 125 Q160 160 150 190 Q140 220 150 255" stroke={C.amberDk} strokeWidth="1.5" fill="none" strokeLinecap="round"/>
              {/* Small beans scattered */}
              {[[220,140],[80,130],[230,250],[70,260],[190,300],[110,290]].map(([cx,cy],i) => (
                <g key={i} transform={`rotate(${i*30},${cx},${cy})`}>
                  <ellipse cx={cx} cy={cy} rx="18" ry="24" fill="#1E1510" stroke={C.amberDk} strokeWidth="0.8" opacity="0.7"/>
                  <line x1={cx} y1={cy-20} x2={cx} y2={cy+20} stroke={C.amberDk} strokeWidth="0.8" opacity="0.5"/>
                </g>
              ))}
              {/* Label */}
              <text x="150" y="350" textAnchor="middle" style={{ fontFamily: C.sans, fontSize: 10, letterSpacing: "0.2em", fill: C.amberDk, textTransform: "uppercase" }}>Single Origin</text>
            </svg>
          </div>

          {/* Year badge */}
          <div ref={numR} style={{ position: "absolute", bottom: -20, right: -20, width: 100, height: 100, background: C.amber, borderRadius: "50%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: `0 12px 40px rgba(212,136,58,0.4)` }}>
            <span style={{ fontFamily: C.serif, fontSize: 32, fontWeight: 700, color: C.bg, lineHeight: 1 }}>5</span>
            <span style={{ fontFamily: C.sans, fontSize: "8px", fontWeight: 500, letterSpacing: "0.16em", textTransform: "uppercase", color: C.bg, opacity: 0.7 }}>Years</span>
          </div>
          <div style={{ position: "absolute", top: 16, left: 16, right: -10, bottom: -10, border: `1px solid rgba(212,136,58,0.2)`, borderRadius: 4, zIndex: -1 }}/>
        </div>

        {/* Text */}
        <div ref={txtR} style={{ flex: "1 1 300px", maxWidth: 520 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 22 }}>
            <span style={{ display: "block", width: 32, height: 1, background: C.amber }}/>
            <span style={{ fontFamily: C.sans, fontSize: "10px", fontWeight: 500, letterSpacing: "0.22em", textTransform: "uppercase", color: C.amber }}>Our Story</span>
          </div>
          <h2 style={{ fontFamily: C.serif, fontSize: "clamp(32px,4vw,58px)", fontWeight: 700, color: C.cream, lineHeight: 1.05, margin: "0 0 22px" }}>
            A café built<br/><em style={{ fontStyle: "italic", color: C.amberLt }}>on obsession</em>
          </h2>
          <p style={{ fontFamily: C.sans, fontSize: "clamp(13px,1.3vw,15px)", fontWeight: 300, lineHeight: 1.9, color: C.muted, margin: "0 0 18px" }}>
            Volta started as a 12-seat espresso bar in 2019 with one goal — serve the most technically precise, seasonally rotating specialty coffee in West London. We built our own roastery in the back, trained our baristas like chefs, and never cut a corner.
          </p>
          <p style={{ fontFamily: C.sans, fontSize: "clamp(13px,1.3vw,15px)", fontWeight: 300, lineHeight: 1.9, color: C.muted, margin: "0 0 36px" }}>
            Every bean tells the story of a farmer. Every cup tells the story of a barista who cared.
          </p>
          <blockquote style={{ margin: 0, padding: "18px 22px", borderLeft: `3px solid ${C.amber}`, background: "rgba(212,136,58,0.06)", borderRadius: "0 4px 4px 0" }}>
            <p style={{ fontFamily: C.serif, fontSize: "clamp(15px,1.8vw,20px)", fontStyle: "italic", fontWeight: 400, color: C.cream, margin: "0 0 10px", lineHeight: 1.55 }}>
              "Coffee is not a commodity. It is a conversation between a farmer, a roaster, and a barista."
            </p>
            <cite style={{ fontFamily: C.sans, fontSize: "9px", fontWeight: 500, letterSpacing: "0.16em", textTransform: "uppercase", color: C.amber, fontStyle: "normal" }}>
              — Ravi Kosta, Founder
            </cite>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

// ─── MENU ─────────────────────────────────────────────────────────────────────
function Menu() {
  const ref   = useRef(null);
  const headR = useRef(null);
  const [hov, setHov] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headR.current.children, { y: 44, opacity: 0, stagger: 0.1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: headR.current, start: "top 85%" } });
      gsap.utils.toArray(".menu-card").forEach((el, i) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 0.85, ease: "power3.out", delay: i * 0.07, scrollTrigger: { trigger: el, start: "top 90%" } });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const cats = [...new Set(MENU.map(m => m.cat))];

  return (
    <section id="menu" ref={ref} style={{ background: C.bg, padding: "clamp(72px,10vw,120px) clamp(24px,6vw,80px)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div ref={headR} style={{ marginBottom: "clamp(40px,6vw,72px)" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <span style={{ display: "block", width: 32, height: 1, background: C.amber }}/>
            <span style={{ fontFamily: C.sans, fontSize: "10px", fontWeight: 500, letterSpacing: "0.22em", textTransform: "uppercase", color: C.amber }}>The menu</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20 }}>
            <h2 style={{ fontFamily: C.serif, fontSize: "clamp(32px,5vw,68px)", fontWeight: 700, color: C.cream, margin: 0, lineHeight: 1.05 }}>
              Crafted<br/><em style={{ fontStyle: "italic", color: C.amberLt }}>to order</em>
            </h2>
            <p style={{ fontFamily: C.sans, fontSize: 13, fontWeight: 300, color: C.muted, maxWidth: 300, lineHeight: 1.8, margin: 0 }}>
              Seasonal. Precise. Never rushed. Our menu rotates with the harvest.
            </p>
          </div>
        </div>

        {cats.map(cat => (
          <div key={cat} style={{ marginBottom: 52 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
              <span style={{ fontFamily: C.sans, fontSize: "10px", fontWeight: 600, letterSpacing: "0.22em", textTransform: "uppercase", color: C.amber }}>{cat}</span>
              <div style={{ flex: 1, height: 1, background: C.faint }}/>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(clamp(240px,30vw,340px),1fr))", gap: "clamp(12px,2vw,20px)" }}>
              {MENU.filter(m => m.cat === cat).map(item => (
                <motion.div key={item.id} className="menu-card"
                  onHoverStart={() => setHov(item.id)}
                  onHoverEnd={() => setHov(null)}
                  style={{
                    padding: "22px 24px",
                    border: `1px solid ${hov === item.id ? "rgba(212,136,58,0.45)" : C.faint}`,
                    borderRadius: 4,
                    background: hov === item.id ? "rgba(212,136,58,0.05)" : C.surface,
                    cursor: "pointer",
                    transition: "border-color 0.3s, background 0.3s",
                    position: "relative",
                    overflow: "hidden",
                  }}>
                  {/* Note tag */}
                  <div style={{ position: "absolute", top: 16, right: 16, fontFamily: C.sans, fontSize: "8px", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: C.bg, background: C.amber, padding: "3px 8px", borderRadius: 2 }}>
                    {item.note}
                  </div>
                  <h3 style={{ fontFamily: C.serif, fontSize: "clamp(17px,1.8vw,21px)", fontWeight: 600, color: C.cream, margin: "0 0 8px", lineHeight: 1.2 }}>{item.name}</h3>
                  <p style={{ fontFamily: C.sans, fontSize: 12, fontWeight: 300, color: C.muted, margin: "0 0 18px", lineHeight: 1.6 }}>{item.desc}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 14, borderTop: `1px solid ${C.faint}` }}>
                    <span style={{ fontFamily: C.serif, fontSize: "clamp(17px,1.8vw,21px)", fontWeight: 400, color: C.amber }}>{item.price}</span>
                    <motion.div animate={{ x: hov === item.id ? 0 : -8, opacity: hov === item.id ? 1 : 0 }} transition={{ duration: 0.2 }}
                      style={{ fontFamily: C.sans, fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: C.amberLt }}>
                      Add →
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── PROCESS ──────────────────────────────────────────────────────────────────
function Process() {
  const ref   = useRef(null);
  const headR = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headR.current.children, { y: 44, opacity: 0, stagger: 0.1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: headR.current, start: "top 85%" } });
      gsap.utils.toArray(".proc-card").forEach((el, i) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 0.9, ease: "power3.out", delay: i * 0.15, scrollTrigger: { trigger: el, start: "top 88%" } });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={ref} style={{ background: C.surface, padding: "clamp(72px,10vw,120px) clamp(24px,6vw,80px)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div ref={headR} style={{ textAlign: "center", marginBottom: "clamp(48px,7vw,80px)" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 20, justifyContent: "center" }}>
            <span style={{ display: "block", width: 32, height: 1, background: C.amber }}/>
            <span style={{ fontFamily: C.sans, fontSize: "10px", fontWeight: 500, letterSpacing: "0.22em", textTransform: "uppercase", color: C.amber }}>The process</span>
            <span style={{ display: "block", width: 32, height: 1, background: C.amber }}/>
          </div>
          <h2 style={{ fontFamily: C.serif, fontSize: "clamp(32px,5vw,64px)", fontWeight: 700, color: C.cream, margin: 0, lineHeight: 1.05 }}>
            From farm<br/><em style={{ fontStyle: "italic", color: C.amberLt }}>to your hands</em>
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(clamp(220px,28vw,320px),1fr))", gap: "clamp(16px,3vw,32px)", position: "relative" }}>
          {STEPS.map((s, i) => (
            <motion.div key={s.n} className="proc-card"
              whileHover={{ y: -6 }} transition={{ duration: 0.3, ease: "easeOut" }}
              style={{ padding: "clamp(28px,4vw,44px)", border: `1px solid ${C.faint}`, borderRadius: 4, background: C.bg, position: "relative", overflow: "hidden" }}>
              {/* Big number bg */}
              <div style={{ position: "absolute", top: -10, right: 16, fontFamily: C.serif, fontSize: 120, fontWeight: 700, color: C.amber, opacity: 0.04, lineHeight: 1, userSelect: "none" }}>{s.n}</div>
              <div style={{ fontFamily: C.serif, fontSize: "clamp(36px,4vw,52px)", fontWeight: 700, color: C.amber, lineHeight: 1, marginBottom: 20 }}>{s.n}</div>
              <h3 style={{ fontFamily: C.serif, fontSize: "clamp(22px,2.5vw,30px)", fontWeight: 600, color: C.cream, margin: "0 0 16px" }}>{s.title}</h3>
              <p style={{ fontFamily: C.sans, fontSize: "clamp(13px,1.3vw,15px)", fontWeight: 300, color: C.muted, lineHeight: 1.85, margin: 0 }}>{s.body}</p>
              {i < STEPS.length - 1 && (
                <div style={{ position: "absolute", top: "50%", right: -16, width: 32, height: 1, background: C.amberDk, transform: "translateY(-50%)", zIndex: 2 }} className="proc-arrow"/>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── VISIT ────────────────────────────────────────────────────────────────────
function Visit() {
  const ref     = useRef(null);
  const bgR     = useRef(null);
  const contentR= useRef(null);
  const [form, setForm] = useState({ name: "", email: "", date: "", guests: "2", notes: "" });
  const [sent, setSent] = useState(false);
  const up = (k, v) => setForm(p => ({ ...p, [k]: v }));

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(bgR.current, { scale: 1.1, duration: 1.5, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 80%" } });
      gsap.from(contentR.current.children, { y: 44, opacity: 0, stagger: 0.12, duration: 0.95, ease: "power3.out", scrollTrigger: { trigger: contentR.current, start: "top 80%" } });
    }, ref);
    return () => ctx.revert();
  }, []);

  const inp = foc => ({
    background: "rgba(242,234,216,0.05)",
    border: `1px solid ${foc ? "rgba(212,136,58,0.7)" : "rgba(212,136,58,0.18)"}`,
    borderRadius: 2, padding: "13px 16px",
    fontFamily: C.sans, fontSize: 14, fontWeight: 300, color: C.cream,
    outline: "none", width: "100%", colorScheme: "dark",
    transition: "border-color 0.2s",
  });

  return (
    <section id="visit" ref={ref} style={{ position: "relative", overflow: "hidden", background: C.bg, padding: "clamp(72px,10vw,130px) clamp(24px,6vw,80px)" }}>
      {/* Decorative BG SVG */}
      <div ref={bgR} style={{ position: "absolute", inset: 0, zIndex: 0, opacity: 0.07, pointerEvents: "none" }}>
        <svg width="100%" height="100%" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <circle cx="400" cy="300" r="200" fill="none" stroke={C.amber} strokeWidth="80"/>
          <circle cx="400" cy="300" r="280" fill="none" stroke={C.amber} strokeWidth="2"/>
          <circle cx="400" cy="300" r="340" fill="none" stroke={C.amber} strokeWidth="1"/>
        </svg>
      </div>
      <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "rgba(12,10,8,0.6)" }}/>

      <div ref={contentR} style={{ position: "relative", zIndex: 10, maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 20, justifyContent: "center" }}>
          <span style={{ display: "block", width: 32, height: 1, background: C.amber }}/>
          <span style={{ fontFamily: C.sans, fontSize: "10px", fontWeight: 500, letterSpacing: "0.22em", textTransform: "uppercase", color: C.amber }}>Book a table</span>
          <span style={{ display: "block", width: 32, height: 1, background: C.amber }}/>
        </div>
        <h2 style={{ fontFamily: C.serif, fontSize: "clamp(32px,5vw,64px)", fontWeight: 700, color: C.cream, margin: "0 0 16px", lineHeight: 1.05 }}>
          Come visit<br/><em style={{ fontStyle: "italic", color: C.amberLt }}>us today</em>
        </h2>
        <p style={{ fontFamily: C.sans, fontSize: "clamp(12px,1.3vw,15px)", fontWeight: 300, color: C.muted, margin: "0 0 44px", lineHeight: 1.85 }}>
          Walk-ins always welcome. Book ahead for groups of 4+.
        </p>

        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
              style={{ padding: "40px 32px", border: `1px solid ${C.faint}`, borderRadius: 4, background: "rgba(242,234,216,0.03)" }}>
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                style={{ width: 60, height: 60, borderRadius: "50%", border: `1px solid ${C.amber}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: 24, color: C.amber }}>✓</motion.div>
              <h3 style={{ fontFamily: C.serif, fontSize: "clamp(22px,3vw,30px)", fontWeight: 600, color: C.cream, margin: "0 0 10px" }}>See you soon!</h3>
              <p style={{ fontFamily: C.sans, fontSize: 13, color: C.muted, lineHeight: 1.75 }}>
                Confirmation sent to <span style={{ color: C.amber }}>{form.email}</span>.<br/>
                We'll have your table ready.
              </p>
              <button onClick={() => { setSent(false); setForm({ name: "", email: "", date: "", guests: "2", notes: "" }); }}
                style={{ marginTop: 20, background: "none", border: `1px solid ${C.faint}`, borderRadius: 2, padding: "10px 28px", fontFamily: C.sans, fontSize: "10px", letterSpacing: "0.14em", textTransform: "uppercase", color: C.muted, cursor: "pointer" }}>
                New booking
              </button>
            </motion.div>
          ) : (
            <motion.div key="form" style={{ display: "flex", flexDirection: "column", gap: 14, textAlign: "left" }}>
              {[
                { k: "name",  l: "Full Name",  t: "text",  ph: "Jane Smith" },
                { k: "email", l: "Email",       t: "email", ph: "jane@example.com" },
                { k: "date",  l: "Preferred date", t: "date", ph: "" },
              ].map(({ k, l, t, ph }) => {
                const [foc, setFoc] = useState(false);
                return (
                  <div key={k}>
                    <label style={{ fontFamily: C.sans, fontSize: "9px", fontWeight: 500, letterSpacing: "0.18em", textTransform: "uppercase", color: foc ? C.amber : "rgba(242,234,216,0.32)", display: "block", marginBottom: 7, transition: "color 0.2s" }}>{l}</label>
                    <input type={t} value={form[k]} placeholder={ph}
                      onChange={e => up(k, e.target.value)}
                      onFocus={() => setFoc(true)} onBlur={() => setFoc(false)}
                      style={inp(foc)}/>
                  </div>
                );
              })}
              {/* Guests */}
              {(() => {
                return (
                  <div>
                    <label style={{ fontFamily: C.sans, fontSize: "9px", fontWeight: 500, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(242,234,216,0.32)", display: "block", marginBottom: 7 }}>Guests</label>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {["1","2","3","4","5","6"].map(n => (
                        <motion.button key={n} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                          onClick={() => up("guests", n)}
                          style={{ width: 44, height: 44, border: `1px solid ${form.guests === n ? C.amber : "rgba(212,136,58,0.2)"}`, borderRadius: 2, fontFamily: C.sans, fontSize: 14, color: form.guests === n ? C.bg : C.muted, background: form.guests === n ? C.amber : "transparent", cursor: "pointer", transition: "all 0.2s" }}>
                          {n}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                );
              })()}
              <motion.button whileHover={{ scale: form.name && form.email ? 1.03 : 1 }} whileTap={{ scale: form.name && form.email ? 0.97 : 1 }}
                onClick={() => form.name && form.email && setSent(true)}
                style={{ marginTop: 8, padding: "15px 40px", background: form.name && form.email ? C.amber : "rgba(212,136,58,0.2)", border: "none", borderRadius: 2, fontFamily: C.sans, fontSize: "11px", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: form.name && form.email ? C.bg : "rgba(242,234,216,0.2)", cursor: form.name && form.email ? "pointer" : "not-allowed", transition: "all 0.25s" }}>
                Reserve my table →
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: C.surface, padding: "clamp(48px,6vw,80px) clamp(24px,6vw,80px) clamp(28px,4vw,48px)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 40, marginBottom: "clamp(36px,5vw,56px)" }}>
          {/* Brand */}
          <div style={{ flex: "0 0 clamp(200px,22vw,260px)" }}>
            <div style={{ fontFamily: C.serif, fontSize: 26, fontWeight: 700, color: C.cream, marginBottom: 6 }}>
              Volta <em style={{ color: C.amber, fontStyle: "italic" }}>Café</em>
            </div>
            <div style={{ fontFamily: C.sans, fontSize: "8px", letterSpacing: "0.26em", textTransform: "uppercase", color: C.amberDk, marginBottom: 18 }}>Specialty Coffee</div>
            <p style={{ fontFamily: C.sans, fontSize: 12, fontWeight: 300, color: C.muted, lineHeight: 1.9, maxWidth: 220 }}>
              14 Kensington Park Rd<br/>Notting Hill, London W11<br/>hello@voltacafe.co.uk
            </p>
          </div>
          {/* Hours */}
          <div>
            <div style={{ fontFamily: C.sans, fontSize: "9px", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase", color: C.amber, marginBottom: 18 }}>Hours</div>
            {[["Mon – Fri", "7:00 AM – 8:00 PM"], ["Saturday", "8:00 AM – 7:00 PM"], ["Sunday", "9:00 AM – 5:00 PM"]].map(([d, t]) => (
              <div key={d} style={{ display: "flex", gap: 24, marginBottom: 11 }}>
                <span style={{ fontFamily: C.sans, fontSize: 12, color: C.muted, minWidth: 72 }}>{d}</span>
                <span style={{ fontFamily: C.sans, fontSize: 12, color: "rgba(242,234,216,0.65)" }}>{t}</span>
              </div>
            ))}
          </div>
          {/* Links */}
          <div>
            <div style={{ fontFamily: C.sans, fontSize: "9px", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase", color: C.amber, marginBottom: 18 }}>Navigate</div>
            {["Story", "Menu", "Process", "Visit", "Press", "Wholesale"].map(l => (
              <div key={l} style={{ marginBottom: 11 }}>
                <a href={`#${l.toLowerCase()}`} style={{ fontFamily: C.sans, fontSize: 12, color: C.muted, textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.color = C.amber}
                  onMouseLeave={e => e.currentTarget.style.color = C.muted}>{l}</a>
              </div>
            ))}
          </div>
          {/* Social */}
          <div>
            <div style={{ fontFamily: C.sans, fontSize: "9px", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase", color: C.amber, marginBottom: 18 }}>Follow</div>
            {[["Instagram", "@voltacafe"], ["TikTok", "@voltacafe.london"], ["Google", "4.9 · 2,600 reviews"]].map(([p, h]) => (
              <div key={p} style={{ marginBottom: 11 }}>
                <span style={{ fontFamily: C.sans, fontSize: 12, color: C.muted }}>{p} · <span style={{ color: "rgba(242,234,216,0.62)" }}>{h}</span></span>
              </div>
            ))}
          </div>
        </div>
        {/* Bottom bar */}
        <div style={{ paddingTop: 24, borderTop: `1px solid ${C.faint}`, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <span style={{ fontFamily: C.sans, fontSize: "10px", color: "rgba(242,234,216,0.2)", letterSpacing: "0.06em" }}>© 2025 Volta Café. All rights reserved.</span>
          <span style={{ fontFamily: C.serif, fontSize: 13, fontStyle: "italic", color: "rgba(212,136,58,0.35)" }}>Every cup, with care.</span>
        </div>
      </div>
    </footer>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function CafePage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600;1,700&family=DM+Sans:wght@200;300;400;500;600&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
        html{scroll-behavior:smooth;-webkit-font-smoothing:antialiased;}
        body{background:#0C0A08;overflow-x:hidden;}
        img{max-width:100%;display:block;}
        a{color:inherit;}
        button{font-family:inherit;}
        textarea{resize:none;}
        textarea:focus{outline:none;}
        input[type="date"]::-webkit-calendar-picker-indicator{filter:invert(0.6) sepia(1) saturate(2) hue-rotate(5deg);cursor:pointer;}

        @keyframes bounce{0%,100%{transform:translateY(0);opacity:.9;}50%{transform:translateY(8px);opacity:.4;}}

        @media(max-width:1024px){ .hero-left,.hero-right{display:none!important;} }
        @media(max-width:768px){
          .nav-links,.nav-cta{display:none!important;}
          .hamburger{display:flex!important;}
          .proc-arrow{display:none!important;}
        }
      `}</style>

      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Story />
        <Menu />
        <Process />
        <Visit />
      </main>
      <Footer />
    </>
  );
}