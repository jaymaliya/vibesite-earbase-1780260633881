"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../components/CartContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const products = [
  {
    id: 1,
    img: "/product-1.jpg",
    name: "Apple EarPods (3.5mm Headphone Plug)",
    description: "Classic Apple sound, straight from the box.",
    price: 499,
  },
  {
    id: 2,
    img: "/product-2.jpg",
    name: "Bose SoundSport Free",
    description: "True wireless freedom built for active lives.",
    price: 499,
  },
  {
    id: 3,
    img: "/product-3.jpg",
    name: "Sony MDR-EX155 In-Ear Headphones",
    description: "Deep bass, pure sound, all-day comfort.",
    price: 499,
  },
  {
    id: 4,
    img: "/product-4.jpg",
    name: "Samsung Galaxy Buds Tuned by AKG (EO-IG955)",
    description: "AKG-tuned precision sound for Galaxy users.",
    price: 499,
  },
];

const faqs = [
  {
    q: "What is earbase's return policy?",
    a: "We offer free returns within 30 days of delivery. All products must be in original condition with packaging intact. Simply initiate a return from your order page and we'll arrange a pickup.",
  },
  {
    q: "Do you offer a warranty?",
    a: "Yes — every product sold on earbase comes with a 2-year manufacturer warranty. We also offer a 6-month earbase protection plan for accidental damage.",
  },
  {
    q: "How fast is delivery?",
    a: "Same-day dispatch on orders placed before 2 PM (weekdays). Metro cities receive delivery within 1–2 business days. All other pincodes within 4–5 business days.",
  },
  {
    q: "Are the products authentic?",
    a: "Absolutely. earbase sources directly from authorised brand distributors. Every product ships with an original brand invoice and warranty card.",
  },
  {
    q: "Is there a minimum order for free shipping?",
    a: "Free shipping on all orders above ₹499. Orders below that incur a flat ₹49 delivery fee.",
  },
];

const reviews = [
  {
    name: "Priya M.",
    location: "Mumbai",
    rating: 5,
    avatar: "https://i.pravatar.cc/64?img=47",
    text: "The Bose SoundSport Free transformed my morning runs. earbase delivered next day, product was sealed and exactly as described. Will not shop earphones anywhere else.",
  },
  {
    name: "Arjun S.",
    location: "Bengaluru",
    rating: 5,
    avatar: "https://i.pravatar.cc/64?img=12",
    text: "Genuine product, fast shipping, great price. earbase is now my go-to for all audio gear — no questions asked.",
  },
  {
    name: "Kavya R.",
    location: "Delhi",
    rating: 4,
    avatar: "https://i.pravatar.cc/64?img=32",
    text: "Sony MDR-EX155 sounds incredible for the price. earbase made it easy — order to doorstep in under 24 hours.",
  },
];

const howItWorks = [
  {
    step: "01",
    title: "Browse the Edit",
    body: "Filter by brand, budget, or use-case. Every listing is curated — no fakes, no grey imports.",
  },
  {
    step: "02",
    title: "Order by 2 PM",
    body: "Same-day dispatch from our Mumbai warehouse. Metro cities get next-morning delivery.",
  },
  {
    step: "03",
    title: "Plug In & Enjoy",
    body: "Every box arrives sealed with original warranty card. If anything's off, we pick it up free.",
  },
];

function StarRow({ count }: { count: number }) {
  return (
    <span style={{ display: "inline-flex", gap: "3px" }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} width="14" height="14" viewBox="0 0 24 24" fill={n <= count ? "var(--accent)" : "none"} stroke="var(--accent)" strokeWidth="1.5" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </span>
  );
}

export default function HomePage() {
  const router = useRouter();
  const { addItem } = useCart();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [email, setEmail] = useState("");
  const [subStatus, setSubStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [addedId, setAddedId] = useState<number | null>(null);

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap');

      :root {
        --bg: #0F0D0B;
        --surface: #1A1815;
        --primary: #C8C8C8;
        --accent: #E0E0E0;
        --text: #F5F0E8;
        --muted: #8A8A8A;
        --font-heading: 'Bebas Neue', sans-serif;
        --font-body: 'DM Sans', sans-serif;
        --radius-sm: 4px;
        --radius-md: 8px;
        --radius-lg: 16px;
        --radius-pill: 999px;
        --shadow-xs: 0 1px 3px rgba(0,0,0,0.4);
        --shadow-sm: 0 2px 8px rgba(0,0,0,0.5);
        --shadow-md: 0 4px 20px rgba(0,0,0,0.55);
        --shadow-lg: 0 8px 32px rgba(0,0,0,0.6);
        --shadow-xl: 0 16px 48px rgba(0,0,0,0.65);
        --space-section: 96px;
        --transition-smooth: all 0.3s cubic-bezier(0.4,0,0.2,1);
      }

      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

      .will-reveal {
        opacity: 0;
        transform: translateY(28px);
        transition: opacity 0.75s cubic-bezier(0.4,0,0.2,1), transform 0.75s cubic-bezier(0.4,0,0.2,1);
      }
      .visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
      }

      .faq-item {
        border-bottom: 1px solid rgba(245,240,232,0.1);
      }
      .faq-item:first-child {
        border-top: 1px solid rgba(245,240,232,0.1);
      }
      .faq-q {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 28px 0;
        cursor: pointer;
        font-family: var(--font-body);
        font-size: 1rem;
        font-weight: 500;
        color: var(--text);
        background: none;
        border: none;
        width: 100%;
        text-align: left;
        gap: 24px;
      }
      .faq-q:hover { color: var(--accent); }
      .faq-a {
        overflow: hidden;
        transition: max-height 0.4s cubic-bezier(0.4,0,0.2,1), opacity 0.35s ease;
        max-height: 0;
        opacity: 0;
      }
      .faq-a.open {
        max-height: 300px;
        opacity: 1;
      }
      .faq-a-inner {
        padding-bottom: 28px;
        font-family: var(--font-body);
        font-size: 0.9375rem;
        line-height: 1.75;
        color: var(--muted);
        max-width: 640px;
      }

      @keyframes marqueeScroll {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      .marquee-track {
        display: flex;
        gap: 0;
        animation: marqueeScroll 28s linear infinite;
        white-space: nowrap;
        will-change: transform;
      }

      @media (max-width: 768px) {
        .hero-grid { grid-template-columns: 1fr !important; min-height: auto !important; }
        .hero-image-col { height: 60vw !important; min-height: 260px; }
        .hero-text-col { padding: 48px 24px 40px !important; }
        .hero-side-label { display: none !important; }
        .hero-headline { font-size: clamp(3rem, 14vw, 4.5rem) !important; }
        .featured-grid { grid-template-columns: 1fr !important; }
        .featured-img-col { height: 56vw !important; min-height: 240px; }
        .hiw-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
        .reviews-grid { grid-template-columns: 1fr !important; }
        .section-pad { padding: 64px 20px !important; }
        .newsletter-row { flex-direction: column !important; align-items: stretch !important; }
        .newsletter-input { border-radius: var(--radius-md) !important; border-right: 1px solid rgba(245,240,232,0.18) !important; }
        .newsletter-btn { border-radius: var(--radius-md) !important; }
        .featured-text-col { padding: 40px 24px !important; }
      }
      @media (min-width: 769px) and (max-width: 1100px) {
        .hero-grid { grid-template-columns: 52fr 48fr !important; }
        .reviews-grid { grid-template-columns: repeat(2, 1fr) !important; }
        .hiw-grid { gap: 24px !important; }
      }
    `;
    document.head.appendChild(style);
    return () => { document.head.removeChild(style); };
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const vp = window.innerHeight;
    els.forEach((el) => {
      if (el.getBoundingClientRect().top > vp) {
        el.classList.add("will-reveal");
      } else {
        el.classList.add("visible");
      }
    });
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.remove("will-reveal");
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  function handleAddToCart(p: (typeof products)[0]) {
    addItem({ id: String(p.id), name: p.name, price: p.price, quantity: 1, image: p.img });
    setAddedId(p.id);
    setTimeout(() => setAddedId(null), 1500);
  }

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubStatus("loading");
    try {
      await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setSubStatus("done");
      setEmail("");
    } catch {
      setSubStatus("error");
    }
  }

  return (
    <div
      style={{
        background: "var(--bg)",
        color: "var(--text)",
        fontFamily: "var(--font-body)",
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      <Navbar />

      {/* ═══════════════════════════════════════════════
          HERO — 55/45 asymmetric split
      ═══════════════════════════════════════════════ */}
      <section
        className="hero-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "55fr 45fr",
          minHeight: "92vh",
          background: "var(--bg)",
          overflow: "hidden",
        }}
      >
        {/* LEFT — text column */}
        <div
          className="hero-text-col"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "80px 56px 80px 80px",
            position: "relative",
          }}
        >
          {/* Vertical side label */}
          <div
            className="hero-side-label"
            style={{
              position: "absolute",
              left: "20px",
              top: "50%",
              transform: "translateY(-50%) rotate(-90deg)",
              transformOrigin: "center center",
              fontSize: "0.58rem",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "var(--muted)",
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              whiteSpace: "nowrap",
              userSelect: "none",
            }}
          >
            earbase — we sell good vibes
          </div>

          {/* Eyebrow */}
          <p
            style={{
              fontSize: "0.68rem",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "var(--primary)",
              fontFamily: "var(--font-body)",
              fontWeight: 700,
              marginBottom: "20px",
            }}
          >
            New Arrivals — 2024
          </p>

          {/* Headline */}
          <h1
            className="hero-headline"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(3rem, 8vw, 6rem)",
              fontWeight: 400,
              letterSpacing: "0.01em",
              lineHeight: 0.95,
              color: "var(--text)",
              marginBottom: "32px",
              textTransform: "uppercase",
            }}
          >
            Sound
            <br />
            You Can
            <br />
            <span style={{ color: "var(--primary)" }}>Feel.</span>
          </h1>

          {/* Subheadline */}
          <p
            style={{
              fontSize: "0.9375rem",
              lineHeight: 1.75,
              color: "var(--muted)",
              maxWidth: "340px",
              marginBottom: "32px",
            }}
          >
            Curated earphones from the world's best audio brands — delivered same-day, guaranteed authentic.
          </p>

          {/* Trust signals */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "20px",
              marginBottom: "40px",
              fontSize: "0.78rem",
              color: "var(--muted)",
              fontWeight: 500,
              alignItems: "center",
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--accent)" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              4.8 / 5 · 10,000+ Reviews
            </span>
            <span>Free delivery above ₹499</span>
            <span>2-Year Warranty</span>
          </div>

          {/* CTA — flat fill, no shadow per brief */}
          <button
            onClick={() => router.push("/shop")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "16px 40px",
              background: "var(--accent)",
              color: "var(--bg)",
              fontFamily: "var(--font-body)",
              fontWeight: 700,
              fontSize: "0.875rem",
              border: "none",
              borderRadius: "var(--radius-md)",
              cursor: "pointer",
              width: "fit-content",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              transition: "transform 0.15s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
            onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
          >
            Shop Now
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* RIGHT — product image bleeds to edge */}
        <div
          className="hero-image-col"
          style={{
            position: "relative",
            overflow: "hidden",
            background: "#1A1815",
          }}
        >
          <img
            src="/product-1.jpg"
            alt="Apple EarPods — earbase featured product"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              transition: "transform 0.8s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          />
          {/* Price badge — no glow, solid bg */}
          <div
            style={{
              position: "absolute",
              bottom: "36px",
              left: "28px",
              background: "var(--bg)",
              border: "1px solid rgba(224,224,224,0.15)",
              borderRadius: "var(--radius-sm)",
              padding: "12px 20px",
            }}
          >
            <p
              style={{
                fontSize: "0.6rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--muted)",
                marginBottom: "4px",
                fontFamily: "var(--font-body)",
              }}
            >
              Starting from
            </p>
            <p
              style={{
                fontSize: "1.6rem",
                fontWeight: 400,
                color: "var(--text)",
                fontFamily: "var(--font-heading)",
                lineHeight: 1,
                letterSpacing: "0.02em",
              }}
            >
              ₹499
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          MARQUEE STRIP
      ═══════════════════════════════════════════════ */}
      <div
        className="reveal"
        style={{
          background: "#1A1815",
          borderTop: "1px solid rgba(245,240,232,0.07)",
          borderBottom: "1px solid rgba(245,240,232,0.07)",
          padding: "14px 0",
          overflow: "hidden",
          userSelect: "none",
        }}
      >
        <div
          className="marquee-track"
          style={{ display: "flex", gap: 0, whiteSpace: "nowrap" }}
        >
          {[...Array(2)].map((_, outerIdx) => (
            <div key={outerIdx} style={{ display: "flex", gap: 0 }}>
              {[
                "Free Shipping Above ₹499",
                "2-Year Warranty",
                "Same-Day Dispatch",
                "100% Authentic",
                "10,000+ Happy Customers",
                "30-Day Returns",
                "earbase — We Sell Good Vibes",
              ].map((item, i) => (
                <span
                  key={i}
                  style={{
                    padding: "0 40px",
                    fontSize: "0.72rem",
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "var(--muted)",
                    fontFamily: "var(--font-body)",
                    fontWeight: 600,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "16px",
                  }}
                >
                  {item}
                  <span style={{ color: "var(--primary)", fontSize: "0.5rem" }}>◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════
          SECTION 1 — FEATURED PRODUCT EDITORIAL SPLIT
      ═══════════════════════════════════════════════ */}
      <section
        id="featured"
        className="reveal section-pad"
        style={{
          padding: "0",
          background: "var(--bg)",
        }}
      >
        <div
          className="featured-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            minHeight: "600px",
          }}
        >
          {/* Image side */}
          <div
            className="featured-img-col"
            style={{
              overflow: "hidden",
              background: "#141210",
              position: "relative",
            }}
          >
            <img
              src="/product-2.jpg"
              alt="Bose SoundSport Free — featured product"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
                transition: "transform 0.8s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />
            {/* Minimal product label overlay */}
            <div
              style={{
                position: "absolute",
                top: "28px",
                left: "28px",
                background: "rgba(15,13,11,0.72)",
                borderRadius: "var(--radius-sm)",
                padding: "6px 14px",
              }}
            >
              <span
                style={{
                  fontSize: "0.62rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "var(--primary)",
                  fontFamily: "var(--font-body)",
                  fontWeight: 700,
                }}
              >
                Editor's Pick
              </span>
            </div>
          </div>

          {/* Text side */}
          <div
            className="featured-text-col"
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "80px 72px",
              background: "#0F0D0B",
              borderLeft: "1px solid rgba(245,240,232,0.06)",
            }}
          >
            <p
              style={{
                fontSize: "0.67rem",
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "var(--muted)",
                fontFamily: "var(--font-body)",
                fontWeight: 600,
                marginBottom: "24px",
              }}
            >
              Featured Product
            </p>

            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2.4rem, 4vw, 4rem)",
                fontWeight: 400,
                letterSpacing: "0.01em",
                lineHeight: 1,
                color: "var(--text)",
                textTransform: "uppercase",
                marginBottom: "24px",
              }}
            >
              Bose SoundSport Free
            </h2>

            <p
              style={{
                fontSize: "0.9375rem",
                lineHeight: 1.8,
                color: "var(--muted)",
                maxWidth: "380px",
                marginBottom: "16px",
              }}
            >
              True wireless freedom built for active lives. Sweat-resistant design, StayHear+ Sport tips, and that unmistakable Bose sound — completely untethered.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "16px",
                marginBottom: "40px",
                fontSize: "0.8rem",
              }}
            >
              {["Water resistant", "6h battery", "Secure fit"].map((feat) => (
                <span
                  key={feat}
                  style={{
                    padding: "6px 14px",
                    border: "1px solid rgba(245,240,232,0.14)",
                    borderRadius: "var(--radius-pill)",
                    color: "var(--muted)",
                    fontFamily: "var(--font-body)",
                    fontWeight: 500,
                    fontSize: "0.72rem",
                    letterSpacing: "0.06em",
                  }}
                >
                  {feat}
                </span>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "32px",
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "2.2rem",
                  fontWeight: 400,
                  color: "var(--text)",
                  letterSpacing: "0.02em",
                }}
              >
                ₹{(499).toLocaleString("en-IN")}
              </span>
              <button
                onClick={() =>
                  router.push(
                    `/product?name=${encodeURIComponent("Bose SoundSport Free")}&price=499&img=${encodeURIComponent("/product-2.jpg")}`
                  )
                }
                style={{
                  padding: "14px 36px",
                  background: "var(--text)",
                  color: "var(--bg)",
                  fontFamily: "var(--font-body)",
                  fontWeight: 700,
                  fontSize: "0.8125rem",
                  border: "none",
                  borderRadius: "var(--radius-md)",
                  cursor: "pointer",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  transition: "transform 0.15s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              >
                View Details
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          SIGNATURE — HOW IT WORKS
      ═══════════════════════════════════════════════ */}
      <section
        id="how-it-works"
        className="reveal section-pad"
        style={{
          padding: "96px 80px",
          background: "#111009",
          borderTop: "1px solid rgba(245,240,232,0.07)",
          borderBottom: "1px solid rgba(245,240,232,0.07)",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          {/* Section label */}
          <p
            style={{
              fontSize: "0.67rem",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "var(--muted)",
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              marginBottom: "56px",
            }}
          >
            How It Works
          </p>

          <div
            className="hiw-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: "48px",
            }}
          >
            {howItWorks.map((step, idx) => (
              <div
                key={idx}
                style={{
                  borderTop: "1px solid rgba(245,240,232,0.12)",
                  paddingTop: "36px",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "3.5rem",
                    fontWeight: 400,
                    color: "rgba(200,200,200,0.12)",
                    lineHeight: 1,
                    marginBottom: "20px",
                    letterSpacing: "0.02em",
                  }}
                >
                  {step.step}
                </p>
                <h3
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.5rem",
                    fontWeight: 400,
                    color: "var(--text)",
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                    marginBottom: "16px",
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.9rem",
                    lineHeight: 1.75,
                    color: "var(--muted)",
                  }}
                >
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          SECTION 2 — FAQ ACCORDION
      ═══════════════════════════════════════════════ */}
      <section
        id="faq"
        className="reveal section-pad"
        style={{
          padding: "96px 80px",
          background: "var(--bg)",
        }}
      >
        <div style={{ maxWidth: "780px", margin: "0 auto" }}>
          <p
            style={{
              fontSize: "0.67rem",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "var(--muted)",
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              marginBottom: "12px",
            }}
          >
            Support
          </p>
          <h2
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2.4rem, 5vw, 4rem)",
              fontWeight: 400,
              color: "var(--text)",
              textTransform: "uppercase",
              letterSpacing: "0.02em",
              lineHeight: 0.95,
              marginBottom: "64px",
            }}
          >
            Frequently Asked
          </h2>

          <div>
            {faqs.map((faq, idx) => (
              <div key={idx} className="faq-item">
                <button
                  className="faq-q"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  aria-expanded={openFaq === idx}
                >
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "0.9375rem", fontWeight: 500, color: "inherit" }}>
                    {faq.q}
                  </span>
                  <span
                    style={{
                      flexShrink: 0,
                      width: "24px",
                      height: "24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "transform 0.3s ease",
                      transform: openFaq === idx ? "rotate(45deg)" : "rotate(0deg)",
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <div className={`faq-a${openFaq === idx ? " open" : ""}`}>
                  <div className="faq-a-inner">{faq.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          SECTION 3 — CUSTOMER REVIEWS
      ═══════════════════════════════════════════════ */}
      <section
        className="reveal section-pad"
        style={{
          padding: "96px 80px",
          background: "#111009",
          borderTop: "1px solid rgba(245,240,232,0.07)",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: "64px",
              flexWrap: "wrap",
              gap: "24px",
            }}
          >
            <div>
              <p
                style={{
                  fontSize: "0.67rem",
                  letterSpacing: "0.24em",
                  textTransform: "uppercase",
                  color: "var(--muted)",
                  fontFamily: "var(--font-body)",
                  fontWeight: 600,
                  marginBottom: "12px",
                }}
              >
                Social Proof
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(2.4rem, 5vw, 4rem)",
                  fontWeight: 400,
                  color: "var(--text)",
                  textTransform: "uppercase",
                  letterSpacing: "0.02em",
                  lineHeight: 0.95,
                }}
              >
                What Customers Say
              </h2>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <StarRow count={5} />
              <span
                style={{
                  fontSize: "0.82rem",
                  color: "var(--muted)",
                  fontFamily: "var(--font-body)",
                }}
              >
                4.8 average · 10,000+ verified
              </span>
            </div>
          </div>

          <div
            className="reviews-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "24px",
            }}
          >
            {reviews.map((rev, idx) => (
              <div
                key={idx}
                style={{
                  background: "var(--bg)",
                  border: "1px solid rgba(245,240,232,0.08)",
                  borderRadius: "var(--radius-md)",
                  padding: "32px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                  transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), border-color 0.3s ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.borderColor = "rgba(245,240,232,0.18)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = "rgba(245,240,232,0.08)";
                }}
              >
                {/* Stars */}
                <StarRow count={rev.rating} />

                {/* Review text */}
                <p
                  style={{
                    fontSize: "0.9rem",
                    lineHeight: 1.8,
                    color: "var(--primary)",
                    fontFamily: "var(--font-body)",
                    flex: 1,
                  }}
                >
                  "{rev.text}"
                </p>

                {/* Reviewer */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    paddingTop: "16px",
                    borderTop: "1px solid rgba(245,240,232,0.08)",
                  }}
                >
                  <img
                    src={rev.avatar}
                    alt={`${rev.name} — verified buyer`}
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      flexShrink: 0,
                      filter: "grayscale(20%)",
                    }}
                  />
                  <div>
                    <p
                      style={{
                        fontSize: "0.85rem",
                        fontWeight: 600,
                        color: "var(--text)",
                        fontFamily: "var(--font-body)",
                      }}
                    >
                      {rev.name}
                    </p>
                    <p
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--muted)",
                        fontFamily: "var(--font-body)",
                      }}
                    >
                      {rev.location} · Verified Buyer
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          SECTION 4 — NEWSLETTER CAPTURE
      ═══════════════════════════════════════════════ */}
      <section
        className="reveal section-pad"
        style={{
          padding: "112px 80px",
          background: "var(--bg)",
          borderTop: "1px solid rgba(245,240,232,0.07)",
        }}
      >
        <div
          style={{
            maxWidth: "720px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontSize: "0.67rem",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "var(--muted)",
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              marginBottom: "16px",
            }}
          >
            Stay in the loop
          </p>

          <h2
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2.6rem, 6vw, 4.5rem)",
              fontWeight: 400,
              color: "var(--text)",
              textTransform: "uppercase",
              letterSpacing: "0.02em",
              lineHeight: 0.95,
              marginBottom: "20px",
            }}
          >
            New drops. Deals. First.
          </h2>

          <p
            style={{
              fontSize: "0.9375rem",
              lineHeight: 1.75,
              color: "var(--muted)",
              marginBottom: "48px",
              maxWidth: "480px",
              margin: "0 auto 48px",
            }}
          >
            Join 10,000+ audio fans. Get early access to product launches, exclusive discounts, and earbase picks — straight to your inbox.
          </p>

          {subStatus === "done" ? (
            <div
              style={{
                padding: "20px 40px",
                border: "1px solid rgba(245,240,232,0.18)",
                borderRadius: "var(--radius-md)",
                display: "inline-block",
              }}
            >
              <p
                style={{
                  fontSize: "0.9rem",
                  color: "var(--primary)",
                  fontFamily: "var(--font-body)",
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                }}
              >
                ✓ You're on the list. Welcome to earbase.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubscribe}>
              <div
                className="newsletter-row"
                style={{
                  display: "flex",
                  alignItems: "stretch",
                  gap: "0",
                  maxWidth: "520px",
                  margin: "0 auto",
                  border: "1px solid rgba(245,240,232,0.18)",
                  borderRadius: "var(--radius-md)",
                  overflow: "hidden",
                }}
              >
                <input
                  className="newsletter-input"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{
                    flex: 1,
                    padding: "16px 24px",
                    background: "transparent",
                    border: "none",
                    borderRight: "1px solid rgba(245,240,232,0.14)",
                    color: "var(--text)",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.9rem",
                    outline: "none",
                  }}
                />
                <button
                  className="newsletter-btn"
                  type="submit"
                  disabled={subStatus === "loading"}
                  style={{
                    padding: "16px 32px",
                    background: "var(--accent)",
                    color: "var(--bg)",
                    fontFamily: "var(--font-body)",
                    fontWeight: 700,
                    fontSize: "0.8125rem",
                    border: "none",
                    cursor: "pointer",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                    transition: "transform 0.15s ease",
                    opacity: subStatus === "loading" ? 0.7 : 1,
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                  onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                >
                  {subStatus === "loading" ? "Subscribing..." : "Subscribe"}
                </button>
              </div>
              {subStatus === "error" && (
                <p
                  style={{
                    marginTop: "12px",
                    fontSize: "0.8rem",
                    color: "var(--muted)",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  Something went wrong. Please try again.
                </p>
              )}
              <p
                style={{
                  marginTop: "16px",
                  fontSize: "0.72rem",
                  color: "var(--muted)",
                  fontFamily: "var(--font-body)",
                  letterSpacing: "0.04em",
                }}
              >
                No spam. Unsubscribe anytime.
              </p>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}