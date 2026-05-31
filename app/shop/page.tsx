"use client";
export const dynamic = 'force-dynamic';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const products = [
  { id: 1, img: "/product-1.jpg", name: "Apple EarPods (3.5mm Headphone Plug)", description: "Classic Apple sound, straight from the box.", price: 499, badge: "NEW" },
  { id: 2, img: "/product-2.jpg", name: "Bose SoundSport Free", description: "True wireless freedom built for active lives.", price: 499, badge: "" },
  { id: 3, img: "/product-3.jpg", name: "Sony MDR-EX155 In-Ear Headphones", description: "Deep bass, pure sound, all-day comfort.", price: 499, badge: "" },
  { id: 4, img: "/product-4.jpg", name: "Samsung Galaxy Buds Tuned by AKG (EO-IG955)", description: "AKG-tuned precision sound for Galaxy users.", price: 499, badge: "" }
];

const FILTERS = ["All", "Wired", "Wireless"];

export default function ShopPage() {
  const { addItem } = useCart() ?? { addItem: () => {} };
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState("All");
  const [addedId, setAddedId] = useState<number | null>(null);

  useEffect(() => {
    const styleEl = document.createElement("style");
    styleEl.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=DM+Sans:wght@300;400;500;600;700&display=swap');
      :root {
        --font-heading: 'Playfair Display', serif;
        --font-body: 'DM Sans', sans-serif;
        --bg: #F7F7F7;
        --surface: #FFFFFF;
        --primary: #1A1A1A;
        --accent: #B8922A;
        --text: #1A1A1A;
        --muted: #8A8A8A;
        --radius-sm: 4px;
        --radius-md: 8px;
        --radius-lg: 16px;
        --radius-pill: 999px;
        --shadow-xs: 0 1px 3px rgba(26,26,26,0.06);
        --shadow-sm: 0 2px 8px rgba(26,26,26,0.08);
        --shadow-md: 0 4px 16px rgba(26,26,26,0.10);
        --shadow-lg: 0 8px 32px rgba(26,26,26,0.12);
        --shadow-xl: 0 16px 48px rgba(26,26,26,0.16);
        --transition-smooth: all 0.3s cubic-bezier(0.4,0,0.2,1);
        --space-section: 96px;
        --space-card: 24px;
        --gradient-hero: linear-gradient(to bottom, rgba(26,26,26,0.55) 0%, rgba(26,26,26,0.18) 100%);
      }
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      body { background: var(--bg); color: var(--text); font-family: var(--font-body); }
      .will-reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.72s cubic-bezier(0.4,0,0.2,1), transform 0.72s cubic-bezier(0.4,0,0.2,1); }
      .visible { opacity: 1 !important; transform: translateY(0) !important; }
      @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
      .marquee-track { animation: marquee 32s linear infinite; display: flex; width: max-content; }
    `;
    document.head.appendChild(styleEl);

    const els = document.querySelectorAll(".reveal");
    const vp = window.innerHeight;
    els.forEach(el => {
      if (el.getBoundingClientRect().top > vp) {
        el.classList.add("will-reveal");
      } else {
        el.classList.add("visible");
      }
    });
    const io = new IntersectionObserver((entries) => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.remove("will-reveal");
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    }), { threshold: 0.08 });
    els.forEach(el => io.observe(el));
    return () => { io.disconnect(); document.head.removeChild(styleEl); };
  }, []);

  function handleAddToCart(e: React.MouseEvent, p: typeof products[0]) {
    e.stopPropagation();
    addItem({ id: crypto.randomUUID(), name: p.name, price: p.price, quantity: 1, image: p.img });
    setAddedId(p.id);
    setTimeout(() => setAddedId(null), 1500);
  }

  const trustItems = [
    "Free Returns",
    "2-Year Warranty",
    "10K+ Reviews",
    "Same-Day Dispatch",
    "Expert-Curated",
    "Authentic Products",
    "Free Returns",
    "2-Year Warranty",
    "10K+ Reviews",
    "Same-Day Dispatch",
    "Expert-Curated",
    "Authentic Products",
  ];

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", fontFamily: "var(--font-body)" }}>
      <Navbar />

      {/* ── SHOP HEADER — EDITORIAL ASYMMETRIC ── */}
      <section
        style={{
          background: "var(--surface)",
          borderBottom: "1px solid rgba(26,26,26,0.08)",
          paddingTop: "72px",
          paddingBottom: "0",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 32px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            alignItems: "flex-end",
            minHeight: "260px",
            gap: "0",
          }}
        >
          {/* Left — oversized editorial heading */}
          <div style={{ paddingBottom: "40px", paddingTop: "40px" }}>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.7rem",
                letterSpacing: "0.22em",
                fontWeight: 700,
                color: "var(--accent)",
                textTransform: "uppercase",
                marginBottom: "16px",
              }}
            >
              The Collection
            </p>
            <h1
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(3.2rem, 6vw, 6rem)",
                fontWeight: 900,
                letterSpacing: "-0.025em",
                lineHeight: 0.95,
                color: "var(--text)",
                marginBottom: "24px",
              }}
            >
              Hear
              <br />
              Everything.
            </h1>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "1rem",
                lineHeight: 1.7,
                color: "var(--muted)",
                maxWidth: "380px",
              }}
            >
              Four precision-picked earphones. One obsession: sound that doesn't compromise.
            </p>
          </div>

          {/* Right — product count + filter strip, vertically centered */}
          <div
            style={{
              paddingBottom: "40px",
              paddingTop: "40px",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              justifyContent: "flex-end",
              gap: "24px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              {FILTERS.map(f => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    padding: "8px 20px",
                    borderRadius: "var(--radius-pill)",
                    border: activeFilter === f ? "1.5px solid var(--accent)" : "1.5px solid rgba(26,26,26,0.18)",
                    background: activeFilter === f ? "var(--accent)" : "transparent",
                    color: activeFilter === f ? "#fff" : "var(--text)",
                    cursor: "pointer",
                    transition: "var(--transition-smooth)",
                  }}
                  onMouseEnter={e => {
                    if (activeFilter !== f) {
                      (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--accent)";
                      (e.currentTarget as HTMLButtonElement).style.color = "var(--accent)";
                    }
                  }}
                  onMouseLeave={e => {
                    if (activeFilter !== f) {
                      (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(26,26,26,0.18)";
                      (e.currentTarget as HTMLButtonElement).style.color = "var(--text)";
                    }
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.85rem",
                color: "var(--muted)",
                letterSpacing: "0.04em",
              }}
            >
              Showing {products.length} products
            </p>
          </div>
        </div>

        {/* Gold rule */}
        <div
          style={{
            height: "2px",
            background: "var(--accent)",
            maxWidth: "1280px",
            margin: "0 auto 0",
          }}
        />
      </section>

      {/* ── TRUST STRIP — MARQUEE ── */}
      <section
        style={{
          background: "var(--primary)",
          padding: "14px 0",
          overflow: "hidden",
        }}
      >
        <div className="marquee-track">
          {trustItems.map((item, i) => (
            <span
              key={i}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.7rem",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#F7F7F7",
                whiteSpace: "nowrap",
                padding: "0 24px",
                display: "flex",
                alignItems: "center",
                gap: "24px",
              }}
            >
              {item}
              <span style={{ color: "var(--accent)", fontSize: "1rem", lineHeight: 1 }}>—</span>
            </span>
          ))}
        </div>
      </section>

      {/* ── PRODUCT GRID — 3 COL DESKTOP ── */}
      <section
        className="reveal"
        style={{
          padding: "72px 32px 96px",
          maxWidth: "1280px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "32px",
          }}
        >
          {products.map((p, idx) => (
            <article
              key={p.id}
              className="reveal"
              onClick={() =>
                router.push(
                  `/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`
                )
              }
              style={{
                background: "var(--surface)",
                border: "1px solid rgba(26,26,26,0.1)",
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                cursor: "pointer",
                transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)",
                display: "flex",
                flexDirection: "column",
                transitionDelay: `${idx * 0.06}s`,
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 40px -8px rgba(184,146,42,0.18)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              {/* Image */}
              <div style={{ overflow: "hidden", position: "relative", background: "#F0EDE8" }}>
                {/* Tag pill */}
                <span
                  style={{
                    position: "absolute",
                    top: "12px",
                    left: "12px",
                    zIndex: 2,
                    fontFamily: "var(--font-body)",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    padding: "4px 10px",
                    borderRadius: "var(--radius-pill)",
                    background: p.tag === "Wireless" ? "var(--accent)" : "var(--primary)",
                    color: "#fff",
                  }}
                >
                  {p.tag}
                </span>
                <img
                  src={p.img}
                  alt={p.name}
                  style={{
                    width: "100%",
                    aspectRatio: "4/5",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.65s ease",
                  }}
                  onMouseEnter={e => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1.05)")}
                  onMouseLeave={e => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1)")}
                />
              </div>

              {/* Card body */}
              <div
                style={{
                  padding: "20px 20px 24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  flex: 1,
                  borderTop: "1px solid rgba(26,26,26,0.06)",
                }}
              >
                <h3
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.05rem",
                    fontWeight: 700,
                    color: "var(--text)",
                    lineHeight: 1.3,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {p.name}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.85rem",
                    color: "var(--muted)",
                    lineHeight: 1.6,
                  }}
                >
                  {p.description}
                </p>

                {/* Price + CTA row */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginTop: "12px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "1.3rem",
                      fontWeight: 700,
                      color: "var(--accent)",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    ₹{p.price.toLocaleString("en-IN")}
                  </span>
                  <button
                    onClick={e => handleAddToCart(e, p)}
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      padding: "10px 18px",
                      borderRadius: "var(--radius-md)",
                      border: "1.5px solid var(--primary)",
                      background: addedId === p.id ? "var(--accent)" : "transparent",
                      color: addedId === p.id ? "#fff" : "var(--text)",
                      cursor: "pointer",
                      transition: "var(--transition-smooth)",
                      whiteSpace: "nowrap",
                    }}
                    onMouseEnter={e => {
                      if (addedId !== p.id) {
                        (e.currentTarget as HTMLButtonElement).style.background = "var(--primary)";
                        (e.currentTarget as HTMLButtonElement).style.color = "#fff";
                      }
                      (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)";
                    }}
                    onMouseLeave={e => {
                      if (addedId !== p.id) {
                        (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                        (e.currentTarget as HTMLButtonElement).style.color = "var(--text)";
                      }
                      (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
                    }}
                    onMouseDown={e => ((e.currentTarget as HTMLButtonElement).style.transform = "scale(0.98)")}
                    onMouseUp={e => ((e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)")}
                  >
                    {addedId === p.id ? "Added ✓" : "Add to Cart"}
                  </button>
                </div>

                {/* View Details link */}
                <button
                  onClick={e => {
                    e.stopPropagation();
                    router.push(
                      `/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`
                    );
                  }}
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "var(--muted)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: "0",
                    textAlign: "left",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.color = "var(--accent)")}
                  onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.color = "var(--muted)")}
                >
                  View Details
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M1 6h10M6 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── EDITORIAL STORY SPLIT — BENTO-STYLE ASYMMETRIC ── */}
      <section
        className="reveal"
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 32px 96px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "60fr 40fr",
            borderRadius: "var(--radius-lg)",
            overflow: "hidden",
            border: "1px solid rgba(26,26,26,0.1)",
          }}
        >
          {/* Left — dark editorial panel */}
          <div
            style={{
              background: "var(--primary)",
              padding: "72px 56px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "40px",
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.7rem",
                  letterSpacing: "0.22em",
                  fontWeight: 700,
                  color: "var(--accent)",
                  textTransform: "uppercase",
                  marginBottom: "20px",
                }}
              >
                Why earbase
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(2rem, 3.5vw, 3.2rem)",
                  fontWeight: 700,
                  fontStyle: "italic",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.1,
                  color: "#F7F7F7",
                  marginBottom: "24px",
                }}
              >
                Engineered for the ear. Built for the world.
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "1rem",
                  lineHeight: 1.75,
                  color: "rgba(247,247,247,0.65)",
                  maxWidth: "440px",
                }}
              >
                Every product on earbase is hand-selected by audio engineers who live and breathe sound. No compromises on drivers, no shortcuts on comfort — just the precise instruments your ears deserve.
              </p>
            </div>

            {/* Stat row */}
            <div
              style={{
                display: "flex",
                gap: "40px",
                borderTop: "1px solid rgba(247,247,247,0.1)",
                paddingTop: "32px",
              }}
            >
              {[
                { stat: "40dB", label: "Noise Isolation" },
                { stat: "10K+", label: "Happy Ears" },
                { stat: "2 Yr", label: "Warranty" },
              ].map(item => (
                <div key={item.label}>
                  <p
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "2rem",
                      fontWeight: 900,
                      color: "var(--accent)",
                      letterSpacing: "-0.02em",
                      lineHeight: 1,
                    }}
                  >
                    {item.stat}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "rgba(247,247,247,0.45)",
                      marginTop: "4px",
                    }}
                  >
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={() => router.push("/shop")}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.8rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                padding: "14px 32px",
                borderRadius: "var(--radius-md)",
                border: "1.5px solid var(--accent)",
                background: "var(--accent)",
                color: "#fff",
                cursor: "pointer",
                alignSelf: "flex-start",
                transition: "transform 0.15s ease",
              }}
              onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)")}
              onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.transform = "scale(1)")}
              onMouseDown={e => ((e.currentTarget as HTMLButtonElement).style.transform = "scale(0.98)")}
              onMouseUp={e => ((e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)")}
            >
              Shop Now
            </button>
          </div>

          {/* Right — product lifestyle image */}
          <div style={{ overflow: "hidden", background: "#E8E3DA", minHeight: "480px", position: "relative" }}>
            <img
              src="/product-2.jpg"
              alt="Bose SoundSport Free wireless earphone in an active lifestyle setting"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
                position: "absolute",
                top: 0,
                left: 0,
                transition: "transform 0.65s ease",
              }}
              onMouseEnter={e => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1.05)")}
              onMouseLeave={e => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1)")}
            />
          </div>
        </div>
      </section>

      {/* ── FEATURE SPEC BENTO — 4-tile mosaic ── */}
      <section
        className="reveal"
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 32px 96px",
        }}
      >
        {/* Section label */}
        <div style={{ marginBottom: "40px", display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.7rem",
                letterSpacing: "0.22em",
                fontWeight: 700,
                color: "var(--accent)",
                textTransform: "uppercase",
                marginBottom: "10px",
              }}
            >
              Sound Engineering
            </p>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.8rem, 3vw, 3rem)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
                color: "var(--text)",
              }}
            >
              Crafted with intent.
            </h2>
          </div>
        </div>

        {/* Bento mosaic */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gridAutoRows: "220px",
            gap: "16px",
          }}
        >
          {/* Tile 1 — spans 2 cols, 2 rows — dark hero stat tile */}
          <div
            style={{
              gridColumn: "span 2",
              gridRow: "span 2",
              background: "var(--primary)",
              borderRadius: "var(--radius-lg)",
              padding: "40px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              overflow: "hidden",
              position: "relative",
            }}
          >
            <div style={{ position: "relative", overflow: "hidden", borderRadius: "var(--radius-md)", flex: 1, marginBottom: "24px" }}>
              <img
                src="/product-1.jpg"
                alt="Close-up texture of Apple EarPods driver and mesh"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  transition: "transform 0.65s ease",
                  filter: "grayscale(20%)",
                }}
                onMouseEnter={e => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1.04)")}
                onMouseLeave={e => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1)")}
              />
            </div>
            <div>
              <p
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "3rem",
                  fontWeight: 900,
                  color: "#F7F7F7",
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                }}
              >
                40dB
              </p>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.85rem",
                  fontWeight: 500,
                  color: "var(--accent)",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginTop: "4px",
                }}
              >
                Noise Isolation
              </p>
            </div>
          </div>

          {/* Tile 2 — Sound Engineering */}
          <div
            style={{
              gridColumn: "span 2",
              background: "var(--surface)",
              borderRadius: "var(--radius-lg)",
              border: "1.5px solid var(--accent)",
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              {/* Inline icon: waveform */}
              <svg width="28" height="20" viewBox="0 0 28 20" fill="none" style={{ marginBottom: "16px" }}>
                <path d="M1 10h2m4-8v16m4-12v8m4-4v0m4-6v12m4-8v4" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <h3
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  color: "var(--text)",
                  marginBottom: "8px",
                  letterSpacing: "-0.01em",
                }}
              >
                Sound Engineering
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.88rem",
                  lineHeight: 1.65,
                  color: "var(--muted)",
                }}
              >
                Custom dynamic drivers tuned to reproduce the full frequency spectrum — from sub-bass rumble to crisp highs.
              </p>
            </div>
          </div>

          {/* Tile 3 — Fit Design */}
          <div
            style={{
              gridColumn: "span 2",
              background: "var(--surface)",
              borderRadius: "var(--radius-lg)",
              border: "1.5px solid rgba(26,26,26,0.1)",
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              {/* Inline icon: ear silhouette */}
              <svg width="24" height="28" viewBox="0 0 24 28" fill="none" style={{ marginBottom: "16px" }}>
                <path d="M12 2C7.03 2 3 6.03 3 11c0 3.87 2.3 7.2 5.6 8.74L9 26h6l.4-6.26C18.7 18.2 21 14.87 21 11 21 6.03 16.97 2 12 2z" stroke="var(--text)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <h3
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  color: "var(--text)",
                  marginBottom: "8px",
                  letterSpacing: "-0.01em",
                }}
              >
                Fit Design
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.88rem",
                  lineHeight: 1.65,
                  color: "var(--muted)",
                }}
              >
                Ergonomically shaped to follow the contours of the outer ear. Hours of wear, zero fatigue.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SOCIAL PROOF — ASYMMETRIC 3-COL ── */}
      <section
        className="reveal"
        style={{
          background: "var(--surface)",
          borderTop: "1px solid rgba(26,26,26,0.08)",
          borderBottom: "1px solid rgba(26,26,26,0.08)",
          padding: "96px 32px",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ marginBottom: "48px" }}>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.7rem",
                letterSpacing: "0.22em",
                fontWeight: 700,
                color: "var(--accent)",
                textTransform: "uppercase",
                marginBottom: "12px",
              }}
            >
              What our listeners say
            </p>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.8rem, 3vw, 3rem)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "var(--text)",
              }}
            >
              10,000+ happy ears.
            </h2>
          </div>

          {/* Asymmetric review grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr",
              gap: "32px",
            }}
          >
            {/* Dominant review — left, large */}
            <div
              style={{
                background: "var(--bg)",
                borderRadius: "var(--radius-lg)",
                border: "1px solid rgba(26,26,26,0.08)",
                padding: "48px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "32px",
              }}
            >
              {/* Stars */}
              <div style={{ display: "flex", gap: "4px" }}>
                {[1,2,3,4,5].map(s => (
                  <svg key={s} width="18" height="18" viewBox="0 0 18 18" fill="var(--accent)">
                    <polygon points="9,1 11.18,6.09 16.82,6.18 12.55,9.95 14.09,15.68 9,12.51 3.91,15.68 5.45,9.95 1.18,6.18 6.82,6.09" />
                  </svg>
                ))}
              </div>
              <blockquote
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(1.3rem, 2.5vw, 2rem)",
                  fontStyle: "italic",
                  fontWeight: 400,
                  lineHeight: 1.45,
                  color: "var(--text)",
                  letterSpacing: "-0.01em",
                }}
              >
                "The Bose SoundSport Free transformed my morning runs. earbase delivered next day, product was sealed and exactly as described. Will not shop earphones anywhere else."
              </blockquote>
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <img
                  src="https://i.pravatar.cc/48?img=47"
                  alt="Priya M., Mumbai customer portrait"
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "2px solid var(--accent)",
                  }}
                />
                <div>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "0.95rem", fontWeight: 700, color: "var(--text)" }}>Priya M.</p>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "0.78rem", color: "var(--muted)", marginTop: "2px" }}>Mumbai</p>
                </div>
              </div>
            </div>

            {/* Right — two stacked micro-reviews */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {[
                {
                  name: "Arjun S.",
                  loc: "Bengaluru",
                  stars: 5,
                  img: "https://i.pravatar.cc/48?img=12",
                  text: "Genuine product, fast shipping, great price. Exactly what I needed.",
                },
                {
                  name: "Kavya R.",
                  loc: "Delhi",
                  stars: 4,
                  img: "https://i.pravatar.cc/48?img=32",
                  text: "Sony MDR-EX155 sounds incredible for the price. earbase made it easy and arrived in 24 hrs.",
                },
              ].map(r => (
                <div
                  key={r.name}
                  style={{
                    background: "var(--bg)",
                    borderRadius: "var(--radius-lg)",
                    border: "1px solid rgba(26,26,26,0.08)",
                    padding: "28px",
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                  }}
                >
                  <div style={{ display: "flex", gap: "3px" }}>
                    {Array.from({ length: r.stars }).map((_, i) => (
                      <svg key={i} width="14" height="14" viewBox="0 0 18 18" fill="var(--accent)">
                        <polygon points="9,1 11.18,6.09 16.82,6.18 12.55,9.95 14.09,15.68 9,12.51 3.91,15.68 5.45,9.95 1.18,6.18 6.82,6.09" />
                      </svg>
                    ))}
                  </div>
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.9rem",
                      lineHeight: 1.65,
                      color: "var(--text)",
                    }}
                  >
                    "{r.text}"
                  </p>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "auto" }}>
                    <img
                      src={r.img}
                      alt={`${r.name} from ${r.loc} review portrait`}
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        border: "1.5px solid rgba(184,146,42,0.4)",
                      }}
                    />
                    <div>
                      <p style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", fontWeight: 700, color: "var(--text)" }}>{r.name}</p>
                      <p style={{ fontFamily: "var(--font-body)", fontSize: "0.72rem", color: "var(--muted)" }}>{r.loc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER CTA BAND ── */}
      <section
        className="reveal"
        style={{
          background: "var(--primary)",
          padding: "96px 32px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.7rem",
            letterSpacing: "0.22em",
            fontWeight: 700,
            color: "var(--accent)",
            textTransform: "uppercase",
            marginBottom: "20px",
          }}
        >
          Free Shipping Above ₹499
        </p>
        <h2
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2rem, 4vw, 4rem)",
            fontWeight: 700,
            fontStyle: "italic",
            letterSpacing: "-0.02em",
            lineHeight: 1.05,
            color: "#F7F7F7",
            marginBottom: "40px",
          }}
        >
          Hear More.{" "}
          <span style={{ color: "var(--accent)" }}>Feel More.</span>
        </h2>
        <button
          onClick={() => router.push("/shop")}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.85rem",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            padding: "16px 48px",
            borderRadius: "var(--radius-md)",
            border: "2px solid var(--accent)",
            background: "var(--accent)",
            color: "#fff",
            cursor: "pointer",
            transition: "transform 0.15s ease",
          }}
          onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)")}
          onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.transform = "scale(1)")}
          onMouseDown={e => ((e.currentTarget as HTMLButtonElement).style.transform = "scale(0.98)")}
          onMouseUp={e => ((e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)")}
        >
          Shop Now
        </button>

        {/* Trust micro-row */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "24px",
            justifyContent: "center",
            marginTop: "40px",
          }}
        >
          {["★ 4.9/5 · 10K Reviews", "Made in India", "Same-Day Dispatch", "2-Year Warranty"].map(t => (
            <span
              key={t}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.08em",
                color: "rgba(247,247,247,0.45)",
                textTransform: "uppercase",
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}