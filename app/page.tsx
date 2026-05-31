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
      @keyframes marqueeScroll {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      .marquee-track { animation: marqueeScroll 30s linear infinite; }
      .will-reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.75s cubic-bezier(0.4,0,0.2,1), transform 0.75s cubic-bezier(0.4,0,0.2,1); }
      .visible { opacity: 1 !important; transform: translateY(0) !important; }
      .faq-row { border-bottom: 1px solid rgba(200,200,200,0.12); }
      .faq-row:first-child { border-top: 1px solid rgba(200,200,200,0.12); }
      @media (max-width: 768px) {
        .hero-grid { grid-template-columns: 1fr !important; min-height: auto !important; }
        .hero-image-col { min-height: 55vw !important; }
        .featured-grid { grid-template-columns: 1fr !important; }
        .hiw-grid { grid-template-columns: 1fr !important; }
        .reviews-grid { grid-template-columns: 1fr !important; }
        .hero-text-col { padding: 48px 24px !important; }
        .hero-headline { font-size: clamp(3rem, 12vw, 4.5rem) !important; }
        .featured-text { padding: 40px 24px !important; }
        .section-pad { padding: 64px 24px !important; }
      }
      @media (min-width: 769px) and (max-width: 1024px) {
        .hero-grid { grid-template-columns: 52fr 48fr !important; }
        .reviews-grid { grid-template-columns: repeat(2,1fr) !important; }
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

      {/* ─── HERO: 55/45 asymmetric split — text left, image bleeds right ─── */}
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
        {/* Left — text column */}
        <div
          className="hero-text-col"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "80px 48px 80px 72px",
            position: "relative",
          }}
        >
          {/* Vertical side label */}
          <div
            style={{
              position: "absolute",
              left: "18px",
              top: "50%",
              transform: "translateY(-50%) rotate(-90deg)",
              transformOrigin: "center center",
              fontSize: "0.6rem",
              letterSpacing: "0.26em",
              textTransform: "uppercase",
              color: "var(--muted)",
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            earbase — we sell good vibes
          </div>

          {/* Eyebrow */}
          <p
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--accent)",
              fontFamily: "var(--font-body)",
              fontWeight: 700,
              marginBottom: "24px",
            }}
          >
            New Arrivals — 2024
          </p>

          {/* Headline */}
          <h1
            className="hero-headline"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(3rem,7vw,6rem)",
              fontWeight: 900,
              letterSpacing: "-0.02em",
              lineHeight: 0.95,
              color: "var(--text)",
              marginBottom: "28px",
              textTransform: "uppercase",
            }}
          >
            Sound
            <br />
            You Can
            <br />
            <span style={{ color: "var(--primary)" }}>Feel.</span>
          </h1>

          {/* Sub */}
          <p
            style={{
              fontSize: "1rem",
              lineHeight: 1.75,
              color: "var(--muted)",
              maxWidth: "360px",
              marginBottom: "36px",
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
              fontSize: "0.8rem",
              color: "var(--muted)",
              fontWeight: 500,
              alignItems: "center",
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="var(--accent)" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              4.8/5 · 10K+ Reviews
            </span>
            <span>Free delivery above ₹499</span>
            <span>2-Year Warranty</span>
          </div>

          {/* CTA */}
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
              fontSize: "0.9375rem",
              border: "none",
              borderRadius: "var(--radius-md)",
              cursor: "pointer",
              width: "fit-content",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              boxShadow: "var(--shadow-lg)",
              transition: "transform 0.15s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
            onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
          >
            Shop Now
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Right — product image bleeds to edge */}
        <div
          className="hero-image-col"
          style={{ position: "relative", overflow: "hidden", background: "var(--surface)" }}
        >
          <img
            src="/product-1.jpg"
            alt="Apple EarPods — earbase hero product"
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
          {/* Starting price badge */}
          <div
            style={{
              position: "absolute",
              bottom: "40px",
              left: "32px",
              background: "var(--bg)",
              border: "1px solid rgba(224,224,224,0.18)",
              borderRadius: "var(--radius-sm)",
              padding: "12px 20px",
              textAlign: "left",
              boxShadow: "var(--shadow-md)",
            }}
          >
            <p
              style={{
                fontSize: "0.6rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--muted)",
                marginBottom: "4px",
              }}
            >
              Starting from
            </p>
            <p
              style={{
                fontSize: "1.5rem",
                fontWeight: 900,
                color: "var(--accent)",
                fontFamily: "var(--font-heading)",
                lineHeight: 1,
              }}
            >
              ₹499
            </p>
          </div>
        </div>
      </section>

      {/* ─── MARQUEE STRIP ─── */}
      <div
        className="reveal"
        style={{
          background: "var(--surface)",
          borderTop: "1px solid rgba(245,240,232,0.06)",
          borderBottom: "1px solid rgba(245,240,232,0.06)",
          padding: "16px 0",
          overflow: "hidden",
        }}
      >
        <div
          className="marquee-track"
          style={{ display: "flex", gap: 0, whiteSpace: "nowrap", width: "max-content" }}
        >
          {[...Array(2)].map((_, ri) => (
            <div key={ri} style={{ display: "flex", alignItems: "center" }}>
              {[
                "Free Returns",
                "2-Year Warranty",
                "10K+ Reviews",
                "Same-Day Dispatch",
                "Expert-Curated",
                "Authentic Brands",
                "₹499 Free Shipping",
                "Made for India",
              ].map((item, i) => (
                <span key={i} style={{ display: "inline-flex", alignItems: "center" }}>
                  <span
                    style={{
                      fontSize: "0.65rem",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      fontWeight: 700,
                      color: "var(--text)",
                      fontFamily: "var(--font-body)",
                      padding: "0 28px",
                    }}
                  >
                    {item}
                  </span>
                  <span
                    style={{
                      color: "var(--accent)",
                      fontSize: "0.5rem",
                      fontWeight: 900,
                      opacity: 0.6,
                    }}
                  >
                    ◆
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ─── FEATURED PRODUCT — editorial asymmetric split (image right) ─── */}
      <section
        id="featured"
        className="reveal featured-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "45fr 55fr",
          minHeight: "560px",
          background: "var(--bg)",
        }}
      >
        {/* Left — copy */}
        <div
          className="featured-text"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "80px 56px 80px 72px",
          }}
        >
          <p
            style={{
              fontSize: "0.65rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--accent)",
              fontWeight: 700,
              marginBottom: "20px",
            }}
          >
            Featured Pick
          </p>
          <h2
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2.4rem,4vw,4rem)",
              fontWeight: 900,
              textTransform: "uppercase",
              letterSpacing: "-0.02em",
              lineHeight: 0.97,
              color: "var(--text)",
              marginBottom: "24px",
            }}
          >
            Bose
            <br />
            SoundSport
            <br />
            <span style={{ color: "var(--primary)" }}>Free</span>
          </h2>
          <p
            style={{
              fontSize: "0.9375rem",
              lineHeight: 1.8,
              color: "var(--muted)",
              maxWidth: "320px",
              marginBottom: "12px",
            }}
          >
            True wireless freedom, engineered for active lives. StayHear+ Sport tips keep them locked in. No wires. No compromise.
          </p>
          <p
            style={{
              fontSize: "1.5rem",
              fontWeight: 900,
              color: "var(--accent)",
              fontFamily: "var(--font-heading)",
              marginBottom: "32px",
            }}
          >
            ₹{(499).toLocaleString("en-IN")}
          </p>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <button
              onClick={() =>
                router.push(
                  `/product?name=${encodeURIComponent(products[1].name)}&price=${products[1].price}&img=${encodeURIComponent(products[1].img)}`
                )
              }
              style={{
                padding: "14px 36px",
                background: "var(--accent)",
                color: "var(--bg)",
                fontFamily: "var(--font-body)",
                fontWeight: 700,
                fontSize: "0.875rem",
                border: "none",
                borderRadius: "var(--radius-md)",
                cursor: "pointer",
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                boxShadow: "var(--shadow-md)",
                transition: "transform 0.15s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
              onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
            >
              View Details
            </button>
            <button
              onClick={() => handleAddToCart(products[1])}
              style={{
                padding: "14px 36px",
                background: "transparent",
                color: "var(--text)",
                fontFamily: "var(--font-body)",
                fontWeight: 600,
                fontSize: "0.875rem",
                border: "1px solid rgba(245,240,232,0.22)",
                borderRadius: "var(--radius-md)",
                cursor: "pointer",
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                transition: "transform 0.15s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
              onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
            >
              {addedId === products[1].id ? "✓ Added" : "Add to Cart"}
            </button>
          </div>
        </div>

        {/* Right — product image bleeds */}
        <div style={{ overflow: "hidden", position: "relative", background: "var(--surface)" }}>
          <img
            src="/product-2.jpg"
            alt="Bose SoundSport Free wireless earphones"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              transition: "transform 0.7s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          />
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section
        id="how-it-works"
        className="reveal section-pad hiw-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "0",
          background: "var(--surface)",
          borderTop: "1px solid rgba(245,240,232,0.06)",
          borderBottom: "1px solid rgba(245,240,232,0.06)",
        }}
      >
        {howItWorks.map((step, i) => (
          <div
            key={i}
            style={{
              padding: "64px 48px",
              borderRight: i < 2 ? "1px solid rgba(245,240,232,0.08)" : "none",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "3.5rem",
                fontWeight: 900,
                color: "var(--bg)",
                lineHeight: 1,
                WebkitTextStroke: "1px rgba(224,224,224,0.35)",
              }}
            >
              {step.step}
            </span>
            <h3
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "1.6rem",
                fontWeight: 900,
                textTransform: "uppercase",
                letterSpacing: "-0.01em",
                color: "var(--text)",
                lineHeight: 1,
              }}
            >
              {step.title}
            </h3>
            <p style={{ fontSize: "0.9375rem", lineHeight: 1.75, color: "var(--muted)" }}>{step.body}</p>
          </div>
        ))}
      </section>

      {/* ─── BEST SELLERS — horizontal rail ─── */}
      <section
        className="reveal"
        style={{
          background: "var(--bg)",
          padding: "80px 0 80px 72px",
          borderBottom: "1px solid rgba(245,240,232,0.06)",
        }}
      >
        <div style={{ paddingRight: "72px", marginBottom: "40px", display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div>
            <p
              style={{
                fontSize: "0.65rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--accent)",
                fontWeight: 700,
                marginBottom: "12px",
              }}
            >
              Best Sellers
            </p>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2rem,3.5vw,3.2rem)",
                fontWeight: 900,
                textTransform: "uppercase",
                letterSpacing: "-0.02em",
                lineHeight: 0.97,
                color: "var(--text)",
              }}
            >
              The Full Range
            </h2>
          </div>
          <button
            onClick={() => router.push("/shop")}
            style={{
              padding: "12px 28px",
              background: "transparent",
              color: "var(--accent)",
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              fontSize: "0.8rem",
              border: "1px solid rgba(224,224,224,0.22)",
              borderRadius: "var(--radius-md)",
              cursor: "pointer",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              transition: "transform 0.15s ease",
              flexShrink: 0,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            View All
          </button>
        </div>

        {/* Horizontal scroll rail */}
        <div
          style={{
            display: "flex",
            gap: "24px",
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            paddingBottom: "16px",
            paddingRight: "72px",
          }}
        >
          {products.map((p) => (
            <article
              key={p.id}
              onClick={() =>
                router.push(
                  `/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`
                )
              }
              style={{
                flex: "0 0 auto",
                width: "300px",
                scrollSnapAlign: "start",
                cursor: "pointer",
                background: "var(--surface)",
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                boxShadow: "var(--shadow-md)",
                transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "var(--shadow-xl)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "var(--shadow-md)";
              }}
            >
              <div style={{ overflow: "hidden", aspectRatio: "4/3" }}>
                <img
                  src={p.img}
                  alt={p.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.6s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />
              </div>
              <div style={{ padding: "20px 20px 24px" }}>
                <h3
                  style={{
                    fontSize: "0.9375rem",
                    fontWeight: 600,
                    color: "var(--text)",
                    lineHeight: 1.4,
                    marginBottom: "6px",
                  }}
                >
                  {p.name}
                </h3>
                <p style={{ fontSize: "0.8125rem", color: "var(--muted)", lineHeight: 1.6, marginBottom: "14px" }}>
                  {p.description}
                </p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: 900,
                      color: "var(--accent)",
                      fontFamily: "var(--font-heading)",
                    }}
                  >
                    ₹{p.price.toLocaleString("en-IN")}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(p);
                    }}
                    style={{
                      padding: "8px 18px",
                      background: addedId === p.id ? "var(--primary)" : "var(--accent)",
                      color: "var(--bg)",
                      fontFamily: "var(--font-body)",
                      fontWeight: 700,
                      fontSize: "0.75rem",
                      border: "none",
                      borderRadius: "var(--radius-md)",
                      cursor: "pointer",
                      letterSpacing: "0.04em",
                      textTransform: "uppercase",
                      transition: "transform 0.15s ease, background 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                    onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
                    onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                  >
                    {addedId === p.id ? "✓ Added" : "Add to Cart"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ─── FAQ ACCORDION ─── */}
      <section
        id="faq"
        className="reveal"
        style={{
          background: "var(--bg)",
          padding: "96px 72px",
        }}
      >
        <div style={{ maxWidth: "780px", margin: "0 auto" }}>
          <p
            style={{
              fontSize: "0.65rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--accent)",
              fontWeight: 700,
              marginBottom: "16px",
            }}
          >
            Common Questions
          </p>
          <h2
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2rem,3.5vw,3.2rem)",
              fontWeight: 900,
              textTransform: "uppercase",
              letterSpacing: "-0.02em",
              lineHeight: 0.97,
              color: "var(--text)",
              marginBottom: "56px",
            }}
          >
            Everything You
            <br />
            Need to Know
          </h2>

          <div>
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="faq-row"
                style={{ cursor: "pointer" }}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "22px 0",
                    gap: "24px",
                  }}
                >
                  <h3
                    style={{
                      fontSize: "1rem",
                      fontWeight: 600,
                      color: openFaq === i ? "var(--accent)" : "var(--text)",
                      lineHeight: 1.4,
                      transition: "color 0.2s ease",
                    }}
                  >
                    {faq.q}
                  </h3>
                  <div
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      border: "1px solid rgba(224,224,224,0.2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      transition: "transform 0.25s ease, border-color 0.2s ease",
                      transform: openFaq === i ? "rotate(45deg)" : "rotate(0deg)",
                      borderColor: openFaq === i ? "var(--accent)" : "rgba(224,224,224,0.2)",
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </div>
                </div>
                {openFaq === i && (
                  <p
                    style={{
                      fontSize: "0.9375rem",
                      lineHeight: 1.8,
                      color: "var(--muted)",
                      paddingBottom: "24px",
                      maxWidth: "620px",
                    }}
                  >
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── REVIEWS ─── */}
      <section
        id="reviews"
        className="reveal section-pad"
        style={{
          background: "var(--surface)",
          padding: "96px 72px",
          borderTop: "1px solid rgba(245,240,232,0.06)",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ marginBottom: "56px" }}>
            <p
              style={{
                fontSize: "0.65rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--accent)",
                fontWeight: 700,
                marginBottom: "16px",
              }}
            >
              Customer Reviews
            </p>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2rem,3.5vw,3.2rem)",
                fontWeight: 900,
                textTransform: "uppercase",
                letterSpacing: "-0.02em",
                lineHeight: 0.97,
                color: "var(--text)",
              }}
            >
              10,000+ Happy Ears
            </h2>
          </div>

          <div
            className="reviews-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "24px",
            }}
          >
            {reviews.map((r, i) => (
              <div
                key={i}
                style={{
                  background: "var(--bg)",
                  borderRadius: "var(--radius-lg)",
                  padding: "32px",
                  boxShadow: "var(--shadow-md)",
                  transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)",
                  border: "1px solid rgba(245,240,232,0.06)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "var(--shadow-xl)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "var(--shadow-md)";
                }}
              >
                {/* Stars */}
                <div style={{ display: "flex", gap: "3px", marginBottom: "20px" }}>
                  {Array.from({ length: 5 }).map((_, si) => (
                    <svg key={si} width="14" height="14" viewBox="0 0 24 24" fill={si < r.rating ? "var(--accent)" : "rgba(224,224,224,0.2)"} xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>

                <p
                  style={{
                    fontSize: "0.9375rem",
                    lineHeight: 1.8,
                    color: "var(--muted)",
                    marginBottom: "24px",
                    fontStyle: "italic",
                  }}
                >
                  "{r.text}"
                </p>

                {/* Reviewer */}
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <img
                    src={r.avatar}
                    alt={`${r.name} avatar`}
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      flexShrink: 0,
                    }}
                  />
                  <div>
                    <p style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--text)", lineHeight: 1.3 }}>
                      {r.name}
                    </p>
                    <p style={{ fontSize: "0.75rem", color: "var(--muted)" }}>{r.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── NEWSLETTER ─── */}
      <section
        id="newsletter"
        className="reveal"
        style={{
          background: "var(--bg)",
          padding: "96px 72px",
          borderTop: "1px solid rgba(245,240,232,0.06)",
        }}
      >
        <div
          style={{
            maxWidth: "640px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontSize: "0.65rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--accent)",
              fontWeight: 700,
              marginBottom: "16px",
            }}
          >
            Stay in the Loop
          </p>
          <h2
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2rem,3.5vw,3.2rem)",
              fontWeight: 900,
              textTransform: "uppercase",
              letterSpacing: "-0.02em",
              lineHeight: 0.97,
              color: "var(--text)",
              marginBottom: "16px",
            }}
          >
            Drops Before
            <br />
            Anyone Else
          </h2>
          <p
            style={{
              fontSize: "0.9375rem",
              lineHeight: 1.75,
              color: "var(--muted)",
              marginBottom: "40px",
            }}
          >
            New launches, exclusive deals, and honest audio reviews — straight to your inbox. No spam. Unsubscribe anytime.
          </p>

          {subStatus === "done" ? (
            <div
              style={{
                padding: "20px 32px",
                background: "var(--surface)",
                borderRadius: "var(--radius-md)",
                color: "var(--text)",
                fontSize: "0.9375rem",
                fontWeight: 600,
                border: "1px solid rgba(224,224,224,0.15)",
              }}
            >
              You're in. Good vibes incoming.
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              style={{
                display: "flex",
                gap: "0",
                maxWidth: "480px",
                margin: "0 auto",
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                border: "1px solid rgba(224,224,224,0.18)",
                boxShadow: "var(--shadow-md)",
              }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                style={{
                  flex: 1,
                  padding: "16px 20px",
                  background: "var(--surface)",
                  border: "none",
                  outline: "none",
                  color: "var(--text)",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.9375rem",
                }}
              />
              <button
                type="submit"
                disabled={subStatus === "loading"}
                style={{
                  padding: "16px 28px",
                  background: "var(--accent)",
                  color: "var(--bg)",
                  fontFamily: "var(--font-body)",
                  fontWeight: 700,
                  fontSize: "0.875rem",
                  border: "none",
                  cursor: subStatus === "loading" ? "not-allowed" : "pointer",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  transition: "transform 0.15s ease",
                  flexShrink: 0,
                  opacity: subStatus === "loading" ? 0.7 : 1,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              >
                {subStatus === "loading" ? "..." : "Subscribe"}
              </button>
            </form>
          )}

          {subStatus === "error" && (
            <p style={{ marginTop: "12px", fontSize: "0.8125rem", color: "var(--muted)" }}>
              Something went wrong. Please try again.
            </p>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}