import { useState, useEffect, useRef } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────
const PROPERTIES = [
  { id:1,  name:"Sky Penthouse",            location:"Palm Jumeirah",              price:"AED 28,500,000",  beds:5, baths:6,  sqft:"7,200",  type:"Penthouse",  status:"FOR SALE" },
  { id:2,  name:"Marina Gate Residence",    location:"Dubai Marina",               price:"AED 4,200,000",   beds:2, baths:2,  sqft:"1,450",  type:"Apartment",  status:"FOR SALE" },
  { id:3,  name:"Creek Horizon Tower",      location:"Dubai Creek Harbour",        price:"AED 3,800,000",   beds:2, baths:2,  sqft:"1,280",  type:"Apartment",  status:"FOR RENT" },
  { id:4,  name:"Emirates Hills Villa",     location:"Emirates Hills",             price:"AED 65,000,000",  beds:7, baths:8,  sqft:"14,500", type:"Villa",       status:"FOR SALE" },
  { id:5,  name:"Downtown Loft",            location:"Downtown Dubai",             price:"AED 5,900,000",   beds:1, baths:2,  sqft:"1,100",  type:"Apartment",  status:"FOR SALE" },
  { id:6,  name:"DIFC Executive Suite",     location:"DIFC",                       price:"AED 2,800,000",   beds:1, baths:1,  sqft:"850",    type:"Commercial", status:"FOR RENT" },
  { id:7,  name:"Jumeirah Bay Island",      location:"Jumeirah Bay",               price:"AED 120,000,000", beds:8, baths:10, sqft:"22,000", type:"Villa",       status:"FOR SALE" },
  { id:8,  name:"The Address Residences",   location:"Downtown Dubai",             price:"AED 7,500,000",   beds:3, baths:3,  sqft:"2,100",  type:"Apartment",  status:"FOR SALE" },
  { id:9,  name:"Dubai Hills Grove",        location:"Dubai Hills Estate",         price:"AED 18,000,000",  beds:5, baths:5,  sqft:"8,400",  type:"Villa",       status:"FOR SALE" },
  { id:10, name:"Bluewaters Residences",    location:"Bluewaters Island",          price:"AED 9,200,000",   beds:3, baths:4,  sqft:"2,800",  type:"Penthouse",  status:"FOR SALE" },
  { id:11, name:"Business Bay Tower Office",location:"Business Bay",               price:"AED 1,900,000",   beds:0, baths:2,  sqft:"1,200",  type:"Commercial", status:"FOR RENT" },
  { id:12, name:"Sobha Hartland Oasis",     location:"Mohammed Bin Rashid City",   price:"AED 12,400,000",  beds:4, baths:4,  sqft:"5,600",  type:"Villa",       status:"FOR SALE" },
];

// Curated, battle-tested Unsplash property images (IDs verified working)
const PROPERTY_IMAGES = [
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80", // 1 – bright penthouse interior
  "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80", // 2 – modern living room
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80", // 3 – glass apartment building
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80", // 4 – luxury villa exterior
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80", // 5 – luxury interior living
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80", // 6 – modern open-plan interior
  "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80", // 7 – white villa with pool
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80", // 8 – luxury bedroom
  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80", // 9 – house with pool exterior
  "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80", //10 – white modern villa
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80", //11 – modern office interior
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80", //12 – mansion with pool
];

// Gradient fallbacks if image fails to load
const GRADIENTS = [
  "linear-gradient(135deg, #1a0f00, #3d2200)",
  "linear-gradient(135deg, #0a1628, #1e3a5f)",
  "linear-gradient(135deg, #0d0d1a, #1a1a3e)",
  "linear-gradient(135deg, #1a0a0a, #3d1515)",
  "linear-gradient(135deg, #0a1a0a, #1a3d1a)",
  "linear-gradient(135deg, #1a1500, #3d3200)",
];

// ─── HOOKS ───────────────────────────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function useScrollY() {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return scrollY;
}

// ─── GLOBAL STYLES ───────────────────────────────────────────────────────────
const GLOBAL_STYLES = `
  :root {
    --bg: #080808;
    --surface: #111111;
    --surface2: #181818;
    --gold: #C9A84C;
    --gold-light: #E8C97A;
    --white: #F5F0E8;
    --muted: #666666;
    --border: rgba(201,168,76,0.2);
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }

  /* Loading screen */
  @keyframes goldLineExpand {
    from { width: 0; }
    to   { width: 180px; }
  }
  @keyframes loadSlideUp {
    from { transform: translateY(0); }
    to   { transform: translateY(-100%); }
  }
  .load-bar {
    animation: goldLineExpand 1.2s ease-out forwards;
  }
  .load-exit {
    animation: loadSlideUp 0.6s cubic-bezier(0.76, 0, 0.24, 1) forwards;
  }

  /* Nav hover underline */
  .nav-link {
    position: relative;
    cursor: pointer;
    color: rgba(245,240,232,0.75);
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 300;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    transition: color 0.3s;
    padding-bottom: 4px;
  }
  .nav-link::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0;
    width: 0; height: 1px;
    background: var(--gold);
    transition: width 0.3s ease;
  }
  .nav-link:hover { color: var(--white); }
  .nav-link:hover::after { width: 100%; }
  .nav-link.active { color: var(--gold); }
  .nav-link.active::after { width: 100%; }

  /* Page transition */
  .page-enter {
    opacity: 0;
    transform: translateY(20px);
  }
  .page-enter-active {
    opacity: 1;
    transform: translateY(0);
    transition: opacity 0.5s ease-out, transform 0.5s ease-out;
  }

  /* Fade up animation */
  .fade-up {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .fade-up.visible {
    opacity: 1;
    transform: translateY(0);
  }

  /* Stagger children */
  .stagger-child:nth-child(1)  { transition-delay: 0ms; }
  .stagger-child:nth-child(2)  { transition-delay: 100ms; }
  .stagger-child:nth-child(3)  { transition-delay: 200ms; }
  .stagger-child:nth-child(4)  { transition-delay: 300ms; }
  .stagger-child:nth-child(5)  { transition-delay: 400ms; }
  .stagger-child:nth-child(6)  { transition-delay: 500ms; }
  .stagger-child:nth-child(7)  { transition-delay: 600ms; }
  .stagger-child:nth-child(8)  { transition-delay: 700ms; }
  .stagger-child:nth-child(9)  { transition-delay: 800ms; }
  .stagger-child:nth-child(10) { transition-delay: 900ms; }
  .stagger-child:nth-child(11) { transition-delay: 1000ms; }
  .stagger-child:nth-child(12) { transition-delay: 1100ms; }

  /* Grain overlay */
  .grain-overlay {
    position: absolute; inset: 0; pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
    opacity: 0.35;
  }

  /* Bouncing chevron */
  @keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50%       { transform: translateY(8px); }
  }
  .bounce { animation: bounce 1.6s ease-in-out infinite; }

  /* Hero word stagger */
  .hero-word {
    opacity: 0;
    transform: translateY(30px);
    animation: wordFadeUp 0.7s ease forwards;
  }
  @keyframes wordFadeUp {
    to { opacity: 1; transform: translateY(0); }
  }

  /* Card hover reveal */
  .card-reveal {
    transform: translateY(100%);
    transition: transform 0.35s ease;
  }
  .property-card:hover .card-reveal {
    transform: translateY(0);
  }
  .property-card {
    transition: box-shadow 0.3s ease, transform 0.3s ease;
  }
  .property-card:hover {
    box-shadow: 0 20px 60px rgba(0,0,0,0.5);
    transform: translateY(-4px);
  }

  /* Button shimmer */
  .btn-gold {
    background: linear-gradient(90deg, var(--gold) 0%, var(--gold-light) 50%, var(--gold) 100%);
    background-size: 200% 100%;
    background-position: 0% 50%;
    transition: background-position 0.5s ease, color 0.3s;
    cursor: pointer;
  }
  .btn-gold:hover { background-position: 100% 50%; }

  .btn-ghost {
    border: 1px solid var(--gold);
    color: var(--gold);
    background: transparent;
    transition: background 0.3s, color 0.3s;
    cursor: pointer;
  }
  .btn-ghost:hover { background: rgba(201,168,76,0.1); }

  /* Mobile overlay nav */
  .mobile-nav {
    transform: translateX(100%);
    transition: transform 0.45s cubic-bezier(0.76, 0, 0.24, 1);
  }
  .mobile-nav.open { transform: translateX(0); }

  /* Instagram tile hover */
  .ig-tile { transition: transform 0.4s ease; overflow: hidden; position: relative; cursor: pointer; }
  .ig-tile:hover { transform: scale(1.03); }
  .ig-overlay {
    position: absolute; inset: 0;
    background: rgba(201,168,76,0.15);
    opacity: 0; transition: opacity 0.3s;
    display: flex; align-items: center; justify-content: center;
  }
  .ig-tile:hover .ig-overlay { opacity: 1; }

  /* Service card hover */
  .service-card {
    transition: box-shadow 0.3s ease, border-color 0.3s ease;
  }
  .service-card:hover {
    box-shadow: 0 0 30px rgba(201,168,76,0.15);
    border-color: var(--gold) !important;
  }

  /* Team card */
  .team-card { transition: transform 0.3s ease; }
  .team-card:hover { transform: translateY(-6px); }

  /* Marquee */
  @keyframes marquee {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
  .marquee-inner { animation: marquee 18s linear infinite; }
  .marquee-inner:hover { animation-play-state: paused; }

  /* Filter pills */
  .filter-pill {
    cursor: pointer;
    transition: background 0.25s, color 0.25s;
    white-space: nowrap;
  }

  /* Input focus */
  .form-input {
    background: transparent;
    border: none;
    border-bottom: 1px solid var(--border);
    color: var(--white);
    outline: none;
    width: 100%;
    padding: 12px 0 8px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    transition: border-color 0.3s;
  }
  .form-input:focus { border-bottom-color: var(--gold); box-shadow: 0 1px 0 var(--gold); }
  .form-input option { background: #181818; color: var(--white); }
  .form-label {
    position: absolute; top: 12px; left: 0;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px; color: var(--muted);
    transition: top 0.2s, font-size 0.2s, color 0.2s;
    pointer-events: none;
  }
  .form-group { position: relative; }
  .form-input:focus + .form-label,
  .form-input:not(:placeholder-shown) + .form-label {
    top: -14px; font-size: 11px; color: var(--gold); letter-spacing: 0.1em;
  }

  /* Accordion */
  .accordion-body {
    max-height: 0; overflow: hidden;
    transition: max-height 0.45s cubic-bezier(0.4, 0, 0.2, 1);
  }
  .accordion-body.open { max-height: 200px; }

  /* Checkmark success */
  @keyframes checkDraw {
    to { stroke-dashoffset: 0; }
  }
  .check-path {
    stroke-dasharray: 50;
    stroke-dashoffset: 50;
    animation: checkDraw 0.5s ease forwards 0.2s;
  }

  /* Gold map grid */
  .map-grid {
    background-image:
      linear-gradient(rgba(201,168,76,0.07) 1px, transparent 1px),
      linear-gradient(90deg, rgba(201,168,76,0.07) 1px, transparent 1px);
    background-size: 40px 40px;
  }

  /* Social icon hover */
  .social-icon { transition: color 0.3s, transform 0.3s; cursor: pointer; }
  .social-icon:hover { color: var(--gold); transform: translateY(-2px); }

  /* Scroll text */
  @keyframes scrollPulse {
    0%, 100% { opacity: 0.4; } 50% { opacity: 1; }
  }
  .scroll-text { animation: scrollPulse 2s ease-in-out infinite; }

  /* Testimonial hover */
  .testimonial-card { transition: border-color 0.3s, transform 0.3s; }
  .testimonial-card:hover { border-color: var(--gold) !important; transform: translateY(-4px); }

  /* Responsive */
  @media (max-width: 768px) {
    .desktop-nav { display: none !important; }
    .hamburger { display: flex !important; }
  }
  @media (min-width: 769px) {
    .hamburger { display: none !important; }
    .mobile-nav { display: none !important; }
  }
`;

// ─── SMALL SHARED COMPONENTS ─────────────────────────────────────────────────

function Label({ children }) {
  return (
    <p style={{
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "11px",
      letterSpacing: "0.2em",
      color: "var(--gold)",
      textTransform: "uppercase",
      marginBottom: "12px",
    }}>{children}</p>
  );
}

function SectionHeading({ children, center = false }) {
  return (
    <h2 style={{
      fontFamily: "'Cormorant Garamond', serif",
      fontWeight: 300,
      fontSize: "clamp(32px, 5vw, 56px)",
      color: "var(--white)",
      lineHeight: 1.1,
      letterSpacing: "-0.01em",
      textAlign: center ? "center" : "left",
    }}>{children}</h2>
  );
}

function Button({ children, variant = "gold", onClick, fullWidth = false, dark = false }) {
  const base = {
    display: "inline-block",
    padding: "14px 32px",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "12px",
    fontWeight: 500,
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    border: "none",
    cursor: "pointer",
    width: fullWidth ? "100%" : "auto",
    textAlign: "center",
  };
  if (variant === "gold") {
    return <button className="btn-gold" style={{ ...base, color: "#080808" }} onClick={onClick}>{children}</button>;
  }
  if (variant === "ghost") {
    return <button className="btn-ghost" style={{ ...base }} onClick={onClick}>{children}</button>;
  }
  if (variant === "dark") {
    return (
      <button style={{ ...base, background: "#080808", color: "var(--white)", border: "1px solid rgba(255,255,255,0.15)" }} onClick={onClick}>{children}</button>
    );
  }
  if (variant === "ghost-dark") {
    return (
      <button style={{ ...base, border: "1px solid rgba(8,8,8,0.4)", color: "#080808", background: "transparent" }} onClick={onClick}>{children}</button>
    );
  }
  return null;
}

function PropertyCard({ property, index = 0, onClick, inView = true }) {
  const img = PROPERTY_IMAGES[index % PROPERTY_IMAGES.length];
  const fallbackGradient = GRADIENTS[index % GRADIENTS.length];
  return (
    <div className={`property-card stagger-child fade-up ${inView ? "visible" : ""}`} style={{
      background: "var(--surface)",
      border: "1px solid var(--border)",
      overflow: "hidden",
      position: "relative",
    }}>
      {/* Image area */}
      <div style={{ height: "240px", position: "relative", overflow: "hidden", background: fallbackGradient }}>
        {/* Real property photo */}
        <img
          src={img}
          alt={property.name}
          loading="lazy"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block",
            transition: "transform 0.5s ease" }}
          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.06)"}
          onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          onError={e => { e.currentTarget.style.display = "none"; }}
        />
        {/* Dark gradient overlay for readability */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,8,8,0.55) 0%, transparent 60%)" }} />
        <div style={{ position: "absolute", top: "14px", left: "14px" }}>
          <span style={{
            background: "var(--gold)",
            color: "#080808",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "0.15em",
            padding: "4px 10px",
          }}>{property.status}</span>
        </div>
        <div style={{ position: "absolute", top: "14px", right: "14px" }}>
          <span style={{
            border: "1px solid var(--gold)",
            color: "var(--gold)",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "10px",
            letterSpacing: "0.15em",
            padding: "4px 10px",
            background: "rgba(8,8,8,0.6)",
          }}>{property.type.toUpperCase()}</span>
        </div>
        {/* Hover reveal button */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, overflow: "hidden", height: "50px" }}>
          <div className="card-reveal" style={{
            background: "var(--gold)",
            height: "50px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "12px",
            fontWeight: 500,
            letterSpacing: "0.15em",
            color: "#080808",
            cursor: "pointer",
          }} onClick={onClick}>VIEW DETAILS →</div>
        </div>
      </div>
      {/* Content */}
      <div style={{ padding: "20px 22px 22px" }}>
        <h3 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 600,
          fontSize: "20px",
          color: "var(--white)",
          marginBottom: "6px",
        }}>{property.name}</h3>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "var(--muted)", marginBottom: "12px", display: "flex", alignItems: "center", gap: "5px" }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          {property.location}
        </p>
        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "22px",
          fontWeight: 600,
          color: "var(--gold)",
          marginBottom: "12px",
        }}>{property.price}</p>
        <div style={{
          display: "flex",
          gap: "16px",
          paddingTop: "12px",
          borderTop: "1px solid var(--border)",
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "12px",
          color: "var(--muted)",
        }}>
          {property.beds > 0 && <span>🛏 {property.beds} Beds</span>}
          <span>🛁 {property.baths} Baths</span>
          <span>📐 {property.sqft} sq.ft</span>
        </div>
      </div>
    </div>
  );
}

// ─── NAVBAR ──────────────────────────────────────────────────────────────────
function Navbar({ currentPage, setCurrentPage }) {
  const scrollY = useScrollY();
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = scrollY > 60;
  const pages = ["Home", "Properties", "About", "Services", "Contact"];

  const navigate = (page) => {
    setCurrentPage(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 40px",
        height: "72px",
        background: scrolled ? "rgba(8,8,8,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "none",
        transition: "background 0.4s, backdrop-filter 0.4s, border 0.4s",
      }}>
        {/* Wordmark */}
        <div style={{ cursor: "pointer", display: "flex", alignItems: "baseline", gap: "6px" }} onClick={() => navigate("Home")}>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontWeight: 400, color: "var(--gold)", letterSpacing: "0.05em" }}>AURA</span>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", fontWeight: 300, color: "var(--muted)", letterSpacing: "0.25em", textTransform: "uppercase" }}>ESTATES</span>
        </div>

        {/* Desktop Nav */}
        <div className="desktop-nav" style={{ display: "flex", gap: "36px", alignItems: "center" }}>
          {pages.map(p => (
            <span key={p} className={`nav-link ${currentPage === p ? "active" : ""}`} onClick={() => navigate(p)}>{p}</span>
          ))}
        </div>

        {/* Hamburger */}
        <button className="hamburger" style={{
          background: "none", border: "none", cursor: "pointer", display: "flex",
          flexDirection: "column", gap: "5px", padding: "8px", zIndex: 1100,
        }} onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
          {menuOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          ) : (
            <>
              <span style={{ width: "24px", height: "1px", background: "var(--white)" }} />
              <span style={{ width: "16px", height: "1px", background: "var(--white)" }} />
              <span style={{ width: "20px", height: "1px", background: "var(--white)" }} />
            </>
          )}
        </button>
      </nav>

      {/* Mobile overlay nav */}
      <div className={`mobile-nav ${menuOpen ? "open" : ""}`} style={{
        position: "fixed", inset: 0, zIndex: 999,
        background: "rgba(8,8,8,0.97)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        gap: "40px",
      }}>
        {pages.map((p, i) => (
          <span key={p} onClick={() => navigate(p)} style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(32px, 8vw, 52px)",
            fontWeight: 300,
            color: currentPage === p ? "var(--gold)" : "var(--white)",
            cursor: "pointer",
            letterSpacing: "0.05em",
            animationDelay: `${i * 60}ms`,
          }}>{p}</span>
        ))}
      </div>
    </>
  );
}

// ─── PAGE TRANSITION ─────────────────────────────────────────────────────────
function PageTransition({ children }) {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setActive(true), 20);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className={`page-enter ${active ? "page-enter-active" : ""}`}>
      {children}
    </div>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer({ setCurrentPage }) {
  const navigate = (p) => {
    setCurrentPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const pages = ["Home", "Properties", "About", "Services", "Contact"];
  const types = ["Apartments", "Villas", "Penthouses", "Commercial", "Off-Plan"];
  return (
    <footer style={{ background: "#050505", borderTop: "1px solid var(--border)", paddingTop: "64px", paddingBottom: "0" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "48px", paddingBottom: "48px" }}>
          {/* Col 1 */}
          <div>
            <div style={{ cursor: "pointer", display: "flex", alignItems: "baseline", gap: "6px", marginBottom: "12px" }} onClick={() => navigate("Home")}>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "24px", color: "var(--gold)" }}>AURA</span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "var(--muted)", letterSpacing: "0.25em", textTransform: "uppercase" }}>ESTATES</span>
            </div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "13px", color: "#888", lineHeight: 1.8, marginBottom: "20px" }}>Dubai's Premier Real Estate Advisor. Connecting discerning clients with extraordinary properties since 2013.</p>
            <div style={{ display: "flex", gap: "16px" }}>
              {[
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>,
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>,
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
              ].map((icon, i) => (
                <span key={i} className="social-icon" style={{ color: "var(--muted)" }}>{icon}</span>
              ))}
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "20px" }}>Quick Links</p>
            {pages.map(p => (
              <p key={p} onClick={() => navigate(p)} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 300, color: "#888", marginBottom: "10px", cursor: "pointer", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "var(--white)"}
                onMouseLeave={e => e.target.style.color = "#888"}
              >{p}</p>
            ))}
          </div>

          {/* Col 3 */}
          <div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "20px" }}>Property Types</p>
            {types.map(t => (
              <p key={t} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 300, color: "#888", marginBottom: "10px" }}>{t}</p>
            ))}
          </div>

          {/* Col 4 */}
          <div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "20px" }}>Contact</p>
            {[
              { icon: "📞", text: "+971 4 000 0000" },
              { icon: "✉️", text: "hello@auraestates.ae" },
              { icon: "📍", text: "Level 32, One Central, DIFC, Dubai, UAE" },
            ].map(({ icon, text }) => (
              <p key={text} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 300, color: "#888", marginBottom: "12px", lineHeight: 1.6 }}>
                <span style={{ marginRight: "8px" }}>{icon}</span>{text}
              </p>
            ))}
          </div>
        </div>

        <div style={{ borderTop: "1px solid var(--border)", padding: "20px 0", textAlign: "center" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "var(--muted)", letterSpacing: "0.05em" }}>
            © 2025 Aura Estates. All Rights Reserved. Dubai, UAE
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── LOADING SCREEN ──────────────────────────────────────────────────────────
function LoadingScreen({ onDone }) {
  const [count, setCount] = useState(0);
  const [exit, setExit] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(c => {
        if (c >= 100) { clearInterval(interval); return 100; }
        return c + 1;
      });
    }, 25);
    const t1 = setTimeout(() => setExit(true), 2800);
    const t2 = setTimeout(() => onDone(), 3400);
    return () => { clearInterval(interval); clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);

  return (
    <div className={exit ? "load-exit" : ""} style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "#080808",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      gap: "16px",
    }}>
      <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "72px", fontWeight: 300, color: "var(--gold)", letterSpacing: "0.1em", lineHeight: 1 }}>AURA</span>
      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 300, letterSpacing: "0.5em", color: "var(--muted)", textTransform: "uppercase" }}>ESTATES</span>
      <div style={{ height: "1px", background: "transparent", marginTop: "8px", position: "relative", width: "180px" }}>
        <div className="load-bar" style={{ height: "1px", background: "var(--gold)", position: "absolute", top: 0, left: 0 }} />
      </div>
      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "var(--muted)", marginTop: "4px" }}>{count}%</span>
    </div>
  );
}

// ─── HOME PAGE ───────────────────────────────────────────────────────────────
function HomePage({ setCurrentPage }) {
  const [heroRef, heroInView] = useInView(0.1);
  const [statsRef, statsInView] = useInView(0.2);
  const [featRef, featInView] = useInView(0.1);
  const [whyRef, whyInView] = useInView(0.1);
  const [testRef, testInView] = useInView(0.1);
  const [igRef, igInView] = useInView(0.1);
  const [ctaRef, ctaInView] = useInView(0.2);

  // Counter animation
  const stats = [
    { label: "Properties", value: 350, suffix: "+", prefix: "" },
    { label: "Volume", value: 2, suffix: "B+", prefix: "AED " },
    { label: "Years", value: 12, suffix: "", prefix: "" },
    { label: "Rating", value: 4.9, suffix: "★", prefix: "", decimal: true },
  ];

  const [counts, setCounts] = useState(stats.map(() => 0));
  const hasCounted = useRef(false);
  useEffect(() => {
    if (statsInView && !hasCounted.current) {
      hasCounted.current = true;
      stats.forEach((s, i) => {
        const steps = 60;
        let step = 0;
        const interval = setInterval(() => {
          step++;
          const progress = step / steps;
          const val = s.decimal
            ? parseFloat((s.value * progress).toFixed(1))
            : Math.floor(s.value * progress);
          setCounts(c => { const n = [...c]; n[i] = val; return n; });
          if (step >= steps) clearInterval(interval);
        }, 30);
      });
    }
  }, [statsInView]);

  const features = [
    { title: "Exclusive Listings", desc: "Access to off-market properties and the finest curated portfolio in Dubai's luxury segment." },
    { title: "Expert Negotiation", desc: "Our seasoned negotiators ensure you secure the best terms on every transaction." },
    { title: "End-to-End Support", desc: "From initial viewing to key handover, we guide you through every step." },
    { title: "Market Intelligence", desc: "Real-time data and insider knowledge of Dubai's ever-evolving property landscape." },
  ];

  const testimonials = [
    { quote: "Aura Estates delivered beyond our expectations. Their knowledge of the Palm Jumeirah market is unmatched.", name: "Mohammed Al Farsi", title: "CEO, Al Farsi Holdings" },
    { quote: "The team was professional, responsive, and genuinely invested in finding us the perfect family home in Emirates Hills.", name: "Sarah & James Whitmore", title: "Private Clients" },
    { quote: "As an investor, I rely on accurate data and swift execution. Aura Estates consistently delivers both.", name: "Priya Mehta", title: "Real Estate Investor" },
  ];

  // Instagram grid — curated real-estate lifestyle images + Pexels reels
  const igMedia = [
    { type: "img", src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80",  alt: "Luxury penthouse interior" },
    { type: "video", src: "https://videos.pexels.com/video-files/3051518/3051518-uhd_2560_1440_25fps.mp4",
      poster: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80" },
    { type: "img", src: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=600&q=80",  alt: "Modern villa with pool" },
    { type: "img", src: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80",  alt: "Luxury house exterior" },
    { type: "video", src: "https://videos.pexels.com/video-files/3997994/3997994-uhd_2560_1440_25fps.mp4",
      poster: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=600&q=80" },
    { type: "img", src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80",  alt: "Mansion aerial view" },
  ];

  const navigate = (p) => { setCurrentPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <PageTransition>
      {/* HERO — looping Pexels video background */}
      <section ref={heroRef} style={{
        height: "100vh", position: "relative", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", textAlign: "center",
        overflow: "hidden",
        background: "#080808",
      }}>
        {/* Full-bleed background video */}
        <video
          autoPlay muted loop playsInline
          style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover", opacity: 0.45, zIndex: 0,
          }}
          poster="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80"
        >
          <source src="https://videos.pexels.com/video-files/3051518/3051518-uhd_2560_1440_25fps.mp4" type="video/mp4" />
        </video>
        {/* Static fallback image visible behind video while it loads */}
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80"
          alt="Luxury Dubai penthouse"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.40, zIndex: 0 }}
        />
        {/* Cinematic dark gradient overlay */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 1,
          background: `
            radial-gradient(ellipse at 70% 60%, rgba(42,26,5,0.6) 0%, transparent 60%),
            radial-gradient(ellipse at 30% 40%, rgba(13,26,42,0.5) 0%, transparent 60%),
            linear-gradient(180deg, rgba(8,8,8,0.55) 0%, rgba(8,8,8,0.75) 100%)
          `
        }} />
        <div className="grain-overlay" style={{ zIndex: 2 }} />
        <div style={{ position: "relative", zIndex: 3, padding: "0 20px", maxWidth: "900px" }}>
          <Label>Dubai's Premier Luxury Real Estate</Label>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            fontSize: "clamp(48px, 9vw, 100px)",
            color: "var(--white)",
            letterSpacing: "-0.02em",
            lineHeight: 1.0,
            marginBottom: "28px",
          }}>
            {"WHERE LUXURY".split(" ").map((w, i) => (
              <span key={i} className="hero-word" style={{ animationDelay: `${i * 120}ms`, display: "inline-block", marginRight: "0.25em" }}>{w}</span>
            ))}
            <br />
            {"FINDS ITS HOME".split(" ").map((w, i) => (
              <span key={i} className="hero-word" style={{ animationDelay: `${(i + 2) * 120}ms`, display: "inline-block", marginRight: "0.25em" }}>{w}</span>
            ))}
          </h1>
          <p className="hero-word" style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "13px",
            letterSpacing: "0.3em",
            color: "var(--gold)",
            marginBottom: "40px",
            animationDelay: "600ms",
          }}>Palm Jumeirah · Downtown Dubai · Dubai Hills · DIFC</p>
          <div className="hero-word" style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap", animationDelay: "800ms" }}>
            <Button variant="gold" onClick={() => navigate("Properties")}>Explore Properties</Button>
            <Button variant="ghost" onClick={() => navigate("Contact")}>Contact Us</Button>
          </div>
        </div>
        {/* Scroll indicator */}
        <div style={{ position: "absolute", left: "32px", bottom: "40px", display: "flex", alignItems: "center", gap: "12px", zIndex: 3 }}>
          <span className="scroll-text" style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "10px",
            letterSpacing: "0.3em",
            color: "var(--muted)",
            textTransform: "uppercase",
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
          }}>Scroll to Discover</span>
        </div>
        <div className="bounce" style={{ position: "absolute", bottom: "32px", left: "50%", transform: "translateX(-50%)", zIndex: 3 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section ref={featRef} style={{ padding: "100px 40px", maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "48px", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <Label>Signature Listings</Label>
            <SectionHeading>Curated Properties of Distinction</SectionHeading>
          </div>
          <span onClick={() => navigate("Properties")} style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "13px",
            color: "var(--gold)",
            cursor: "pointer",
            letterSpacing: "0.05em",
            borderBottom: "1px solid var(--gold)",
            paddingBottom: "2px",
          }}>View All Properties →</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
          {PROPERTIES.slice(0, 3).map((p, i) => (
            <PropertyCard key={p.id} property={p} index={i} inView={featInView} onClick={() => navigate("Properties")} />
          ))}
        </div>
      </section>

      {/* STATS BAR */}
      <section ref={statsRef} style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "60px 40px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "40px", textAlign: "center", position: "relative" }}>
          {stats.map((s, i) => (
            <div key={s.label} style={{ position: "relative" }}>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 6vw, 56px)", fontWeight: 300, color: "var(--gold)", lineHeight: 1 }}>
                {s.prefix}{counts[i]}{s.suffix}
              </p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", letterSpacing: "0.2em", color: "var(--muted)", textTransform: "uppercase", marginTop: "8px" }}>{s.label}</p>
              {i < stats.length - 1 && <div style={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", width: "1px", height: "40px", background: "var(--border)" }} className="desktop-nav" />}
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section ref={whyRef} style={{ padding: "100px 40px", maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "64px", alignItems: "center" }}>
          {/* Left */}
          <div>
            <Label>Why Aura Estates</Label>
            <SectionHeading>Experience the Pinnacle of Real Estate Service</SectionHeading>
            <div style={{ marginTop: "40px", display: "flex", flexDirection: "column", gap: "28px" }}>
              {features.map((f, i) => (
                <div key={f.title} className={`fade-up stagger-child ${whyInView ? "visible" : ""}`} style={{ display: "flex", gap: "16px" }}>
                  <div style={{ flexShrink: 0, width: "20px", height: "20px", marginTop: "2px" }}>
                    <svg viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="9" stroke="var(--gold)" strokeWidth="1"/><path d="M6 10l3 3 5-5" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 500, color: "var(--white)", marginBottom: "6px" }}>{f.title}</p>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 300, color: "#888", lineHeight: 1.8 }}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Right: real luxury interior image with gold frame */}
          <div className={`fade-up ${whyInView ? "visible" : ""}`} style={{ transitionDelay: "200ms" }}>
            <div style={{
              height: "520px",
              border: "1px solid var(--gold)",
              position: "relative",
              overflow: "hidden",
            }}>
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85"
                alt="Luxury Dubai interior"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                onError={e => { e.currentTarget.parentElement.style.background="linear-gradient(135deg,#1a0f00,#3d2200)"; e.currentTarget.style.display="none"; }}
              />
              {/* Subtle dark vignette */}
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(8,8,8,0.35) 0%, transparent 60%)" }} />
              {/* Inner gold border */}
              <div style={{ position: "absolute", inset: "12px", border: "1px solid rgba(201,168,76,0.25)", pointerEvents: "none" }} />
              {/* Caption badge */}
              <div style={{
                position: "absolute", bottom: "20px", left: "20px",
                background: "rgba(8,8,8,0.75)", backdropFilter: "blur(10px)",
                border: "1px solid var(--border)",
                padding: "10px 18px",
              }}>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase" }}>Signature Penthouse · Palm Jumeirah</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section ref={testRef} style={{ padding: "100px 40px", background: "var(--surface)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <Label>Client Voices</Label>
            <SectionHeading center>What Our Clients Say</SectionHeading>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
            {testimonials.map((t, i) => (
              <div key={t.name} className={`testimonial-card stagger-child fade-up ${testInView ? "visible" : ""}`} style={{
                background: "var(--surface2)",
                border: "1px solid var(--border)",
                padding: "36px 32px",
              }}>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "64px", color: "var(--gold)", lineHeight: 0.8, marginBottom: "16px", opacity: 0.6 }}>"</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 300, color: "#AAAAAA", lineHeight: 1.8, marginBottom: "24px" }}>{t.quote}</p>
                <div style={{ display: "flex", gap: "3px", marginBottom: "12px" }}>
                  {[...Array(5)].map((_, j) => <span key={j} style={{ color: "var(--gold)", fontSize: "14px" }}>★</span>)}
                </div>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "17px", color: "var(--white)" }}>{t.name}</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: "4px" }}>{t.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSTAGRAM TEASER */}
      {/* Replace with Behold.so embed for live Instagram feed */}
      <section ref={igRef} style={{ padding: "100px 40px", maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <Label>Follow Our Journey</Label>
          <SectionHeading center>@auraestates</SectionHeading>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px", marginBottom: "32px" }}>
          {igMedia.map((m, i) => (
            <div key={i} className={`ig-tile fade-up stagger-child ${igInView ? "visible" : ""}`}
              style={{ aspectRatio: "1", position: "relative", background: "#111", overflow: "hidden" }}>
              {m.type === "video" ? (
                <video
                  autoPlay muted loop playsInline
                  poster={m.poster}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                >
                  <source src={m.src} type="video/mp4" />
                </video>
              ) : (
                <img src={m.src} alt={m.alt} loading="lazy"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              )}
              <div className="ig-overlay">
                {m.type === "video"
                  ? <svg width="32" height="32" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                  : <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                }
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center" }}>
          <a href="https://instagram.com/auraestates" target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
            <Button variant="ghost">Follow on Instagram</Button>
          </a>
        </div>
      </section>

      {/* CTA BANNER */}
      <section ref={ctaRef} style={{
        background: "linear-gradient(135deg, #C9A84C 0%, #8B6914 100%)",
        padding: "80px 40px",
        textAlign: "center",
      }}>
        <div className={`fade-up ${ctaInView ? "visible" : ""}`} style={{ maxWidth: "700px", margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 300, color: "#080808", marginBottom: "16px" }}>
            Ready to Find Your Dream Property in Dubai?
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, color: "rgba(8,8,8,0.7)", fontSize: "15px", marginBottom: "36px", lineHeight: 1.8 }}>
            Our team of Dubai real estate experts is standing by to help you discover your perfect luxury property.
          </p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <Button variant="dark" onClick={() => navigate("Properties")}>Start Your Search</Button>
            <Button variant="ghost-dark" onClick={() => navigate("Contact")}>Speak to an Agent</Button>
          </div>
        </div>
      </section>

      <Footer setCurrentPage={setCurrentPage} />
    </PageTransition>
  );
}

// ─── PROPERTIES PAGE ─────────────────────────────────────────────────────────
function PropertiesPage({ setCurrentPage }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "Apartment", "Villa", "Penthouse", "Commercial", "Off-Plan"];
  const [activePage, setActivePage] = useState(1);
  const filtered = activeFilter === "All" ? PROPERTIES : PROPERTIES.filter(p => p.type === activeFilter);
  const [listRef, listInView] = useInView(0.05);

  return (
    <PageTransition>
      {/* Hero — real aerial Dubai image */}
      <section style={{
        height: "50vh", position: "relative",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center",
        overflow: "hidden", background: "#080808",
      }}>
        <img
          src="https://images.unsplash.com/photo-1574168697739-3e864fe0c359?auto=format&fit=crop&w=1600&q=80"
          alt="Dubai skyline aerial view"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.40, zIndex: 0 }}
          onError={e => { e.currentTarget.style.opacity="0"; }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(8,8,8,0.5) 0%, rgba(8,8,8,0.85) 100%)", zIndex: 1 }} />
        <div className="grain-overlay" style={{ zIndex: 2 }} />
        <div style={{ position: "relative", zIndex: 3 }}>
          <Label>Portfolio</Label>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(40px, 8vw, 80px)", color: "var(--white)" }}>OUR PORTFOLIO</h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "14px", color: "#888", marginTop: "12px", letterSpacing: "0.05em" }}>
            Handpicked properties across Dubai's most prestigious addresses
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <div style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)", padding: "0 40px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", gap: "8px", padding: "16px 0", overflowX: "auto", scrollbarWidth: "none" }}>
          {filters.map(f => (
            <button key={f} className="filter-pill" onClick={() => { setActiveFilter(f); setActivePage(1); }} style={{
              padding: "8px 20px",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "12px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              border: "1px solid var(--border)",
              background: activeFilter === f ? "var(--gold)" : "transparent",
              color: activeFilter === f ? "#080808" : "var(--muted)",
              cursor: "pointer",
              minHeight: "44px",
            }}>{f}</button>
          ))}
        </div>
      </div>

      {/* Property Grid */}
      <section ref={listRef} style={{ padding: "64px 40px", maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "24px" }}>
          {filtered.map((p, i) => (
            <PropertyCard key={p.id} property={p} index={i} inView={listInView} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px", color: "var(--muted)", fontFamily: "'DM Sans', sans-serif" }}>
            No properties found for this filter.
          </div>
        )}
      </section>

      {/* Pagination */}
      <div style={{ display: "flex", justifyContent: "center", gap: "8px", paddingBottom: "80px" }}>
        {[1,2,3].map(n => (
          <button key={n} onClick={() => setActivePage(n)} style={{
            width: "40px", height: "40px",
            border: "1px solid var(--border)",
            background: activePage === n ? "var(--gold)" : "transparent",
            color: activePage === n ? "#080808" : "var(--muted)",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "13px",
            cursor: "pointer",
          }}>{n}</button>
        ))}
        <button style={{ padding: "0 16px", height: "40px", border: "1px solid var(--border)", background: "transparent", color: "var(--muted)", fontFamily: "'DM Sans', sans-serif", fontSize: "13px", cursor: "pointer" }}>...</button>
      </div>

      <Footer setCurrentPage={setCurrentPage} />
    </PageTransition>
  );
}

// ─── ABOUT PAGE ──────────────────────────────────────────────────────────────
function AboutPage({ setCurrentPage }) {
  const [storyRef, storyInView] = useInView(0.1);
  const [teamRef, teamInView] = useInView(0.1);
  const [valRef, valInView] = useInView(0.1);

  const team = [
    { name: "Khalid Al Rashid", title: "Managing Director",  bio: "20+ years in Dubai's luxury property landscape.",
      avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=300&q=80" },
    { name: "Sophia Laurent",   title: "Head of Residential", bio: "Specializing in ultra-prime waterfront properties.",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80" },
    { name: "Marcus Webb",      title: "Investment Director",  bio: "Guiding global investors in Dubai real estate.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80" },
    { name: "Layla Hassan",     title: "Client Relations",     bio: "Delivering white-glove service at every step.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80" },
  ];

  const values = [
    { num: "01", title: "Integrity", desc: "We operate with complete transparency and unwavering ethical standards in every client relationship." },
    { num: "02", title: "Excellence", desc: "We pursue perfection across every touchpoint, from first consultation to final handover." },
    { num: "03", title: "Innovation", desc: "We leverage cutting-edge market intelligence and technology to deliver superior outcomes." },
  ];

  const awards = [
    "Top Agency Dubai 2023", "Luxury Real Estate Award", "Best Client Service 2022",
    "Property Excellence Award", "Elite Broker 2023", "Innovation in RE 2024",
    "Top Agency Dubai 2023", "Luxury Real Estate Award", "Best Client Service 2022",
    "Property Excellence Award", "Elite Broker 2023", "Innovation in RE 2024",
  ];

  return (
    <PageTransition>
      {/* Hero — Dubai skyline background */}
      <section style={{
        height: "60vh", position: "relative",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center",
        overflow: "hidden", background: "#080808",
      }}>
        <img
          src="https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1600&q=80"
          alt="Downtown Dubai at golden hour"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.30, zIndex: 0 }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(8,8,8,0.4) 0%, rgba(8,8,8,0.85) 100%)", zIndex: 1 }} />
        <div className="grain-overlay" style={{ zIndex: 2 }} />
        <div style={{ position: "relative", zIndex: 3 }}>
          <Label>Our Story</Label>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(40px, 8vw, 80px)", color: "var(--white)" }}>OUR STORY</h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "15px", color: "#888", marginTop: "12px" }}>A Decade of Excellence in Dubai Real Estate</p>
        </div>
      </section>

      {/* Brand Story */}
      <section ref={storyRef} style={{ padding: "100px 40px", maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "64px", alignItems: "center" }}>
          {/* Real Dubai skyline / luxury image */}
          <div className={`fade-up ${storyInView ? "visible" : ""}`} style={{
            height: "560px",
            border: "1px solid var(--gold)",
            position: "relative",
            overflow: "hidden",
            background: "linear-gradient(135deg,#1a0f00,#0d1a2a)",
          }}>
            <img
              src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=85"
              alt="Dubai Marina at dusk"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              onError={e => { e.currentTarget.style.display="none"; }}
            />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,8,8,0.65) 0%, transparent 55%)" }} />
            <div style={{ position: "absolute", inset: "12px", border: "1px solid rgba(201,168,76,0.2)", pointerEvents: "none" }} />
            <div style={{
              position: "absolute", bottom: "20px", left: "20px",
              background: "rgba(8,8,8,0.75)", backdropFilter: "blur(10px)",
              border: "1px solid var(--border)",
              padding: "10px 18px",
            }}>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", color: "var(--gold)", opacity: 0.9 }}>Est. 2013</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", color: "var(--muted)", letterSpacing: "0.2em", textTransform: "uppercase", marginTop: "2px" }}>Dubai, UAE</p>
            </div>
          </div>
          {/* Text */}
          <div className={`fade-up ${storyInView ? "visible" : ""}`} style={{ transitionDelay: "150ms" }}>
            <Label>Est. 2013 · Dubai, UAE</Label>
            <SectionHeading>Built on Trust, Driven by Excellence</SectionHeading>
            <div style={{ marginTop: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
              {[
                "Founded in 2013 by a group of visionary real estate professionals, Aura Estates was built on a single conviction: that luxury property transactions deserved a different level of care. In a market moving fast, we chose to move with precision.",
                "Over the past decade, we have established ourselves as the premier destination for buyers, sellers, and investors seeking the finest properties across Dubai's iconic neighborhoods — from the gilded shores of Palm Jumeirah to the architectural marvels of Downtown.",
                "Our philosophy is simple: every client is unique, every property is exceptional, and every transaction deserves our absolute best. This belief has driven us to close over AED 2 billion in transactions and earn the trust of clients from over 40 nationalities.",
              ].map((p, i) => (
                <p key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "14px", color: "#AAAAAA", lineHeight: 1.8 }}>{p}</p>
              ))}
            </div>
            <div style={{ height: "1px", background: "var(--gold)", opacity: 0.4, margin: "28px 0" }} />
            <div style={{ display: "flex", gap: "40px" }}>
              <div>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "32px", color: "var(--gold)" }}>350+</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Properties Sold</p>
              </div>
              <div>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "32px", color: "var(--gold)" }}>AED 2B+</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase" }}>In Transactions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section ref={teamRef} style={{ padding: "100px 40px", background: "var(--surface)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <Label>The People Behind Aura</Label>
            <SectionHeading center>Meet the Team</SectionHeading>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "32px" }}>
            {team.map((m, i) => (
              <div key={m.name} className={`team-card stagger-child fade-up ${teamInView ? "visible" : ""}`} style={{ textAlign: "center" }}>
                <div style={{ width: "120px", height: "120px", borderRadius: "50%", margin: "0 auto 20px", border: "2px solid var(--gold)", overflow: "hidden", position: "relative", background: "#1a0f00" }}>
                  <img src={m.avatar} alt={m.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }}
                    onError={e => { e.currentTarget.style.display="none"; }} />
                </div>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", color: "var(--white)", marginBottom: "4px" }}>{m.name}</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "var(--gold)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "10px" }}>{m.title}</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 300, color: "#888" }}>{m.bio}</p>
                <div style={{ marginTop: "12px", display: "flex", justifyContent: "center" }}>
                  <span className="social-icon" style={{ color: "var(--muted)" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section ref={valRef} style={{ padding: "100px 40px", background: "#050505" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <Label>Our Philosophy</Label>
            <SectionHeading center>What We Stand For</SectionHeading>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px" }}>
            {values.map((v, i) => (
              <div key={v.num} className={`stagger-child fade-up ${valInView ? "visible" : ""}`} style={{ padding: "40px 32px", borderTop: "2px solid var(--gold)", background: "var(--surface)" }}>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "56px", color: "var(--gold)", opacity: 0.15, lineHeight: 1, marginBottom: "8px" }}>{v.num}</p>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", color: "var(--white)", marginBottom: "12px" }}>{v.title}</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 300, color: "#888", lineHeight: 1.8 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section style={{ padding: "80px 0", background: "var(--surface)", overflow: "hidden" }}>
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <Label>Recognition</Label>
          <SectionHeading center>Awards & Accolades</SectionHeading>
        </div>
        <div style={{ overflow: "hidden", whiteSpace: "nowrap" }}>
          <div className="marquee-inner" style={{ display: "inline-flex", gap: "48px", padding: "0 24px" }}>
            {awards.map((a, i) => (
              <span key={i} style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "13px",
                letterSpacing: "0.15em",
                color: "var(--muted)",
                border: "1px solid var(--border)",
                padding: "12px 24px",
                whiteSpace: "nowrap",
                display: "inline-block",
              }}>{a}</span>
            ))}
          </div>
        </div>
      </section>

      <Footer setCurrentPage={setCurrentPage} />
    </PageTransition>
  );
}

// ─── SERVICES PAGE ────────────────────────────────────────────────────────────
function ServicesPage({ setCurrentPage }) {
  const [svcRef, svcInView] = useInView(0.05);
  const [procRef, procInView] = useInView(0.1);
  const [ctaRef, ctaInView] = useInView(0.2);
  const navigate = (p) => { setCurrentPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const services = [
    {
      name: "Residential Sales",
      desc: "Expert guidance for buying and selling the finest homes across Dubai's most coveted neighborhoods, from penthouses to private villas.",
      icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    },
    {
      name: "Commercial Leasing",
      desc: "Strategic commercial property solutions for businesses seeking premium office space, retail units, and mixed-use developments in DIFC and Business Bay.",
      icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
    },
    {
      name: "Property Management",
      desc: "Comprehensive management services to maximize the return on your property investment, from tenant sourcing to maintenance coordination.",
      icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/></svg>,
    },
    {
      name: "Investment Advisory",
      desc: "Data-driven investment strategy tailored to your financial goals, leveraging our deep knowledge of Dubai's high-yield property sectors.",
      icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
    },
    {
      name: "Off-Plan Sales",
      desc: "Access the most sought-after off-plan developments before they reach the open market, with exclusive launch pricing and flexible payment plans.",
      icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>,
    },
    {
      name: "Relocation Services",
      desc: "Seamless end-to-end relocation support for individuals and corporations moving to Dubai, including visa guidance and lifestyle concierge.",
      icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    },
  ];

  const steps = [
    { num: "01", title: "Consultation", desc: "We begin by understanding your goals, preferences, and investment horizon in a confidential discussion." },
    { num: "02", title: "Property Search", desc: "Our team curates a bespoke selection of properties that match your exact criteria and lifestyle." },
    { num: "03", title: "Negotiation", desc: "Our expert negotiators secure the best possible terms on your behalf, protecting your interests." },
    { num: "04", title: "Handover", desc: "We manage all documentation, legalities, and logistics to ensure a seamless, stress-free completion." },
  ];

  return (
    <PageTransition>
      {/* Hero — luxury interior video loop */}
      <section style={{
        height: "50vh", position: "relative",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center",
        overflow: "hidden", background: "#080808",
      }}>
        <video
          autoPlay muted loop playsInline
          poster="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.30, zIndex: 0 }}
        >
          <source src="https://videos.pexels.com/video-files/3757629/3757629-uhd_2560_1440_25fps.mp4" type="video/mp4" />
        </video>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(8,8,8,0.55) 0%, rgba(8,8,8,0.85) 100%)", zIndex: 1 }} />
        <div className="grain-overlay" style={{ zIndex: 2 }} />
        <div style={{ position: "relative", zIndex: 3 }}>
          <Label>What We Offer</Label>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(40px, 8vw, 80px)", color: "var(--white)" }}>OUR SERVICES</h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "14px", color: "#888", marginTop: "12px" }}>Full-spectrum real estate solutions for buyers, sellers & investors</p>
        </div>
      </section>

      {/* Services Grid */}
      <section ref={svcRef} style={{ padding: "100px 40px", maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
          {services.map((s, i) => (
            <div key={s.name} className={`service-card stagger-child fade-up ${svcInView ? "visible" : ""}`} style={{
              border: "1px solid var(--border)",
              background: "var(--surface)",
              padding: "40px 32px",
              minHeight: "300px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}>
              <div>{s.icon}</div>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", fontWeight: 300, color: "var(--white)" }}>{s.name}</h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 300, color: "#888", lineHeight: 1.8, flex: 1 }}>{s.desc}</p>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "var(--gold)", letterSpacing: "0.1em", cursor: "pointer", borderBottom: "1px solid var(--gold)", paddingBottom: "2px", alignSelf: "flex-start" }}>Learn More →</span>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section ref={procRef} style={{ padding: "100px 40px", background: "var(--surface)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <Label>Our Process</Label>
            <SectionHeading center>How We Work</SectionHeading>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "0", position: "relative" }}>
            {steps.map((st, i) => (
              <div key={st.num} className={`stagger-child fade-up ${procInView ? "visible" : ""}`} style={{ textAlign: "center", padding: "32px 24px", position: "relative" }}>
                {i < steps.length - 1 && (
                  <div style={{ position: "absolute", top: "44px", right: 0, width: "50%", height: "1px", borderTop: "1px dashed var(--gold)", opacity: 0.4, display: window.innerWidth < 768 ? "none" : "block" }} />
                )}
                <div style={{
                  width: "52px", height: "52px", borderRadius: "50%",
                  border: "1px solid var(--gold)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 20px",
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "18px", color: "var(--gold)",
                }}>{st.num}</div>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", color: "var(--white)", marginBottom: "10px" }}>{st.title}</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 300, color: "#888", lineHeight: 1.8 }}>{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment CTA */}
      <section ref={ctaRef} style={{ padding: "80px 40px", background: "#050505" }}>
        <div className={`fade-up ${ctaInView ? "visible" : ""}`} style={{ maxWidth: "680px", margin: "0 auto", textAlign: "center" }}>
          <Label>Dubai Investment</Label>
          <SectionHeading center>Investing in Dubai Real Estate?</SectionHeading>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "14px", color: "#888", lineHeight: 1.8, marginTop: "16px", marginBottom: "36px" }}>
            Dubai offers one of the world's most attractive property investment environments — zero capital gains tax, freehold ownership for expats, high rental yields, and a thriving economy. Our investment team is ready to help you capitalize on this unique opportunity.
          </p>
          <Button variant="gold" onClick={() => navigate("Contact")}>Speak to Our Investment Team</Button>
        </div>
      </section>

      <Footer setCurrentPage={setCurrentPage} />
    </PageTransition>
  );
}

// ─── CONTACT PAGE ─────────────────────────────────────────────────────────────
function ContactPage({ setCurrentPage }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", interest: "", budget: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [faqRef, faqInView] = useInView(0.1);

  const faqs = [
    { q: "Can foreigners buy property in Dubai?", a: "Yes, foreigners can purchase freehold property in designated areas across Dubai. The process is straightforward and legally protected under UAE property law. Our team will guide you through every step of the acquisition." },
    { q: "What areas are freehold for expats?", a: "Popular freehold areas include Palm Jumeirah, Downtown Dubai, Dubai Marina, Emirates Hills, and Jumeirah Bay Island, among many others. These areas allow expats to own property outright with full title deed." },
    { q: "What are the typical transaction fees?", a: "Buyers typically pay a 4% DLD (Dubai Land Department) registration fee, a real estate agent commission of around 2%, and administrative fees. We provide a full cost breakdown before any commitment." },
    { q: "How long does a property purchase take?", a: "A ready property transaction typically completes in 30–60 days from signing the MOU. Off-plan properties follow the developer's construction timeline, usually 2–4 years with milestone payment plans." },
    { q: "Do you offer property management services?", a: "Absolutely. Our property management division handles everything from tenant sourcing and rent collection to maintenance and periodic inspections, ensuring your investment performs optimally." },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageTransition>
      {/* Hero — DIFC skyline */}
      <section style={{
        height: "40vh", position: "relative",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center",
        overflow: "hidden", background: "#080808",
      }}>
        <img
          src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=80"
          alt="Dubai DIFC skyline"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.28, zIndex: 0 }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(8,8,8,0.5) 0%, rgba(8,8,8,0.9) 100%)", zIndex: 1 }} />
        <div className="grain-overlay" style={{ zIndex: 2 }} />
        <div style={{ position: "relative", zIndex: 3 }}>
          <Label>Reach Out</Label>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(40px, 8vw, 80px)", color: "var(--white)" }}>GET IN TOUCH</h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "14px", color: "#888", marginTop: "12px" }}>Our team of experts is ready to assist you</p>
        </div>
      </section>

      {/* Contact Split */}
      <section style={{ padding: "100px 40px", maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "80px" }}>
          {/* Left */}
          <div>
            <Label>Contact Information</Label>
            <SectionHeading>Let's Start a Conversation</SectionHeading>
            <div style={{ marginTop: "36px", display: "flex", flexDirection: "column", gap: "20px" }}>
              {[
                { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.29h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.89a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.9z"/></svg>, text: "+971 4 000 0000" },
                { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>, text: "hello@auraestates.ae" },
                { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>, text: "Level 32, One Central, DIFC, Dubai, UAE" },
                { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>, text: "Mon–Sat: 9:00 AM – 7:00 PM GST" },
              ].map(({ icon, text }) => (
                <div key={text} style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                  <div style={{ flexShrink: 0, marginTop: "2px" }}>{icon}</div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 300, color: "#AAAAAA", lineHeight: 1.6 }}>{text}</p>
                </div>
              ))}
            </div>

            {/* Social row */}
            <div style={{ display: "flex", gap: "16px", marginTop: "28px" }}>
              {[
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>,
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>,
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>,
              ].map((icon, i) => (
                <span key={i} className="social-icon" style={{ color: "var(--muted)" }}>{icon}</span>
              ))}
            </div>

            {/* Map placeholder */}
            <div style={{ marginTop: "36px" }}>
              <div className="map-grid" style={{
                height: "220px",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <div style={{ textAlign: "center" }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="var(--gold)" opacity="0.8"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3" fill="#080808"/></svg>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "var(--muted)", marginTop: "8px", letterSpacing: "0.1em" }}>DUBAI, UAE</p>
                </div>
              </div>
              <a href="https://maps.google.com/?q=DIFC+Dubai" target="_blank" rel="noreferrer" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "var(--gold)", letterSpacing: "0.1em", display: "block", marginTop: "8px", textDecoration: "none" }}>View on Google Maps →</a>
            </div>
          </div>

          {/* Right: Form */}
          <div>
            {submitted ? (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "400px", gap: "20px" }}>
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                  <circle cx="32" cy="32" r="30" stroke="var(--gold)" strokeWidth="1.5"/>
                  <path className="check-path" d="M20 33 L29 42 L46 25" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                </svg>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", color: "var(--white)", textAlign: "center" }}>Thank you.</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 300, color: "#888", textAlign: "center", lineHeight: 1.8 }}>We'll be in touch within 24 hours.</p>
                <button onClick={() => setSubmitted(false)} style={{ marginTop: "12px", background: "none", border: "1px solid var(--border)", color: "var(--muted)", padding: "10px 24px", fontFamily: "'DM Sans', sans-serif", fontSize: "12px", cursor: "pointer", letterSpacing: "0.1em" }}>Send Another Enquiry</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
                <Label>Send an Enquiry</Label>
                {/* Fields */}
                {[
                  { key: "name",  label: "Full Name",     type: "text" },
                  { key: "email", label: "Email Address",  type: "email" },
                  { key: "phone", label: "Phone Number",   type: "tel" },
                ].map(({ key, label, type }) => (
                  <div key={key} className="form-group">
                    <input
                      className="form-input"
                      type={type}
                      placeholder=" "
                      value={form[key]}
                      onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                      required={key !== "phone"}
                    />
                    <label className="form-label">{label}</label>
                  </div>
                ))}
                {/* Selects */}
                <div className="form-group">
                  <select className="form-input" value={form.interest} onChange={e => setForm(f => ({ ...f, interest: e.target.value }))} required>
                    <option value="" disabled>Property Interest</option>
                    {["Buy", "Rent", "Invest", "Other"].map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <select className="form-input" value={form.budget} onChange={e => setForm(f => ({ ...f, budget: e.target.value }))} required>
                    <option value="" disabled>Budget Range</option>
                    {["Under AED 1M", "1M–3M", "3M–10M", "10M+"].map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
                {/* Textarea */}
                <div className="form-group">
                  <textarea
                    className="form-input"
                    placeholder="Message"
                    rows={4}
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    style={{ resize: "none", borderBottom: "1px solid var(--border)" }}
                  />
                </div>
                <Button variant="gold" fullWidth>Send Enquiry</Button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section ref={faqRef} style={{ padding: "80px 40px", background: "var(--surface)" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <Label>Common Questions</Label>
            <SectionHeading center>Frequently Asked</SectionHeading>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {faqs.map((faq, i) => (
              <div key={i} style={{ borderBottom: "1px solid var(--border)" }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{
                  width: "100%", background: "none", border: "none", cursor: "pointer",
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: "24px 0", textAlign: "left",
                  minHeight: "44px",
                }}>
                  <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", color: "var(--white)", fontWeight: 300 }}>{faq.q}</span>
                  <span style={{
                    color: "var(--gold)", fontSize: "24px", fontWeight: 300, flexShrink: 0, marginLeft: "16px",
                    transform: openFaq === i ? "rotate(45deg)" : "rotate(0deg)",
                    transition: "transform 0.3s ease",
                    display: "inline-block",
                  }}>+</span>
                </button>
                <div className={`accordion-body ${openFaq === i ? "open" : ""}`}>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 300, color: "#888", lineHeight: 1.8, paddingBottom: "24px" }}>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer setCurrentPage={setCurrentPage} />
    </PageTransition>
  );
}

// ─── APP ROOT ────────────────────────────────────────────────────────────────
export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [currentPage, setCurrentPage] = useState("Home");

  // Inject global styles + Google Fonts
  useEffect(() => {
    // Fonts
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=DM+Sans:wght@300;400;500&display=swap";
    document.head.appendChild(link);

    // Styles
    const style = document.createElement("style");
    style.innerHTML = GLOBAL_STYLES;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(link);
      document.head.removeChild(style);
    };
  }, []);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case "Home":       return <HomePage       setCurrentPage={setCurrentPage} />;
      case "Properties": return <PropertiesPage setCurrentPage={setCurrentPage} />;
      case "About":      return <AboutPage      setCurrentPage={setCurrentPage} />;
      case "Services":   return <ServicesPage   setCurrentPage={setCurrentPage} />;
      case "Contact":    return <ContactPage    setCurrentPage={setCurrentPage} />;
      default:           return <HomePage       setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", fontFamily: "'DM Sans', sans-serif" }}>
      {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}
      {loaded && (
        <>
          <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
          <main style={{ paddingTop: "72px" }}>
            {renderPage()}
          </main>
        </>
      )}
    </div>
  );
}
