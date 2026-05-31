"use client";
import { useEffect, useState, useRef } from "react";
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
    text: "Genuine product, fast shipping, great price.",
  },
  {
    name: "Kavya R.",
    location: "Delhi",
    rating: 4,
    avatar: "https://i.pravatar.cc/64?img=32",
    text: "Sony MDR-EX155 sounds incredible for the price. earbase made it easy.",
  },
];

export default function HomePage() {
  const router = useRouter();
  const { addItem } = useCart();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [email, setEmail] = useState("");
  const [subStatus, setSubStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [addedId, setAddedId] = useState<number | null>(null);

  // Inject keyframes for marquee
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      @keyframes marquee {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      .marquee-track { animation: marquee 28s linear infinite; }
      .reveal { }
      .will-reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.7s cubic-bezier(0.4,0,0.2,1), transform 0.7s cubic-bezier(0.4,0,0.2,1); }
      .visible { opacity: 1 !important; transform: translateY(0) !important; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  // Scroll reveal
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

  function handleAddToCart(p: typeof products[0]) {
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
    <div style={{ background: "var(--bg)", color: "var(--text)", fontFamily: "var(--font-body)", minHeight: "100vh" }}>
      <Navbar />

      {/* ── HERO: Product-first asymmetric split ── */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          minHeight: "92vh",
          background: "var(--surface)",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* Left: text column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "80px 48px 80px 64px",
            position: "relative",
            zIndex: 2,
          }}
        >
          {/* Rotated vertical label — SIGNATURE MOVE */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: "50%",
              transform: "translateY(-50%) rotate(-90deg)",
              transformOrigin: "center center",
              fontSize: "0.6rem",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "var(--muted)",
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            earbase — we sell good vibes
          </div>

          {/* Gold rule */}
          <div
            style={{
              width: "48px",
              height: "2px",
              background: "var(--accent)",
              marginBottom: "32px",
            }}
          />

          <p
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--accent)",
              fontFamily: "var(--font-body)",
              fontWeight: 700,
              marginBottom: "20px",
            }}
          >
            New Arrivals 2024
          </p>

          <h1
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(3.2rem, 5.5vw, 5.5rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.05,
              color: "var(--primary)",
              marginBottom: "24px",
              fontStyle: "italic",
            }}
          >
            Sound you
            <br />
            can feel.
          </h1>

          <p
            style={{
              fontSize: "1.0625rem",
              lineHeight: 1.75,
              color: "var(--muted)",
              maxWidth: "340px",
              marginBottom: "40px",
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
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#B8922A" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              4.8/5 · 10K+ Reviews
            </span>
            <span>Free delivery above ₹499</span>
            <span>2-Year Warranty</span>
          </div>

          <button
            onClick={() => router.push("/shop")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "16px 40px",
              background: "var(--primary)",
              color: "#F7F7F7",
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              fontSize: "0.9375rem",
              border: "none",
              borderRadius: "var(--radius-md)",
              cursor: "pointer",
              width: "fit-content",
              letterSpacing: "0.02em",
              transition: "transform 0.15s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
            onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
          >
            Shop Now
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Right: product image bleeds to edge */}
        <div style={{ position: "relative", overflow: "hidden" }}>
          <img
            src="/product-1.jpg"
            alt="Apple EarPods — earbase hero product"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              transform: "scale(1.04) translateY(-8px)",
              transition: "transform 0.8s ease",
            }}
          />
          {/* Subtle bottom scrim */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "30%",
              background: "linear-gradient(to top, rgba(247,247,247,0.35), transparent)",
            }}
          />
          {/* Gold rule bisecting hero */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "-40px",
              right: 0,
              height: "1px",
              background: "var(--accent)",
              opacity: 0.6,
            }}
          />
          {/* Price badge */}
          <div
            style={{
              position: "absolute",
              bottom: "48px",
              right: "40px",
              background: "var(--surface)",
              border: "1px solid var(--accent)",
              borderRadius: "var(--radius-sm)",
              padding: "12px 20px",
              textAlign: "center",
            }}
          >
            <p style={{ fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)", marginBottom: "4px" }}>Starting from</p>
            <p style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--accent)", fontFamily: "var(--font-heading)" }}>₹499</p>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            section.hero-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ── TRUST MARQUEE STRIP ── */}
      <div
        className="reveal"
        style={{
          background: "var(--bg)",
          borderTop: "1px solid rgba(26,26,26,0.08)",
          borderBottom: "1px solid rgba(26,26,26,0.08)",
          padding: "18px 0",
          overflow: "hidden",
        }}
      >
        <div
          className="marquee-track"
          style={{
            display: "flex",
            gap: "0",
            whiteSpace: "nowrap",
            width: "max-content",
          }}
        >
          {[...Array(2)].map((_, ri) => (
            <div key={ri} style={{ display: "flex", alignItems: "center" }}>
              {["Free Returns", "2-Year Warranty", "10K+ Reviews", "Same-Day Dispatch", "Expert-Curated", "Authentic Brands", "Free Returns", "2-Year Warranty", "10K+ Reviews", "Same-Day Dispatch"].map((item, i) => (
                <span key={i} style={{ display: "inline-flex", alignItems: "center" }}>
                  <span
                    style={{
                      fontSize: "0.7rem",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      fontWeight: 700,
                      color: "var(--primary)",
                      fontFamily: "var(--font-body)",
                      padding: "0 32px",
                    }}
                  >
                    {item}
                  </span>
                  <span style={{ color: "var(--accent)", fontSize: "1rem", fontWeight: 700 }}>—</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── FEATURED PRODUCT — editorial split ── */}
      <section
        className="reveal"
        id="featured"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          minHeight: "560px",
          background: "var(--surface)",
        }}
      >
        {/* Left: image */}
        <div style={{ overflow: "hidden", position: "relative", minHeight: "480px" }}>
          <img
            src="/product-2.jpg"
            alt="Bose SoundSport Free — featured product"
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

        {/* Right: copy */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "64px 64px 64px 56px",
            background: "#1A1A1A",
          }}
        >
          <p
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--accent)",
              fontWeight: 700,
              fontFamily: "var(--font-body)",
              marginBottom: "20px",
            }}
          >
            Editor's Pick
          </p>
          <h2
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2rem, 3.5vw, 3rem)",
              fontWeight: 700,
              fontStyle: "italic",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              color: "#F7F7F7",
              marginBottom: "20px",
            }}
          >
            Bose SoundSport Free
          </h2>
          <p
            style={{
              fontSize: "1rem",
              lineHeight: 1.75,
              color: "rgba(247,247,247,0.6)",
              marginBottom: "16px",
              maxWidth: "380px",
            }}
          >
            True wireless freedom built for active lives. 5 hours of battery with 15 more in the case. IPX4 sweat resistance. Bluetooth 5.0.
          </p>
          <div
            style={{
              display: "flex",
              gap: "24px",
              marginBottom: "36px",
              flexWrap: "wrap",
            }}
          >
            {["5 hrs battery", "IPX4 rated", "BT 5.0"].map((spec) => (
              <span
                key={spec}
                style={{
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--accent)",
                  fontWeight: 600,
                  borderBottom: "1px solid rgba(184,146,42,0.3)",
                  paddingBottom: "2px",
                }}
              >
                {spec}
              </span>
            ))}
          </div>
          <p style={{ fontFamily: "var(--font-heading)", fontSize: "1.75rem", color: "#F7F7F7", fontWeight: 400, marginBottom: "32px" }}>
            ₹499
          </p>
          <div style={{ display: "flex", gap: "16px" }}>
            <button
              onClick={() => router.push(`/product?name=${encodeURIComponent(products[1].name)}&price=${products[1].price}&img=${encodeURIComponent(products[1].img)}`)}
              style={{
                padding: "14px 32px",
                background: "var(--accent)",
                color: "#1A1A1A",
                border: "none",
                borderRadius: "var(--radius-md)",
                fontWeight: 700,
                fontSize: "0.9rem",
                cursor: "pointer",
                letterSpacing: "0.02em",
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
                padding: "14px 32px",
                background: "transparent",
                color: "#F7F7F7",
                border: "1px solid rgba(247,247,247,0.25)",
                borderRadius: "var(--radius-md)",
                fontWeight: 600,
                fontSize: "0.9rem",
                cursor: "pointer",
                transition: "transform 0.15s ease, border-color 0.2s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.02)"; e.currentTarget.style.borderColor = "var(--accent)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.borderColor = "rgba(247,247,247,0.25)"; }}
              onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
              onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
            >
              {addedId === 2 ? "✓ Added" : "Add to Cart"}
            </button>
          </div>
        </div>
      </section>

      {/* ── FEATURE BENTO — asymmetric 2-col ── */}
      <section
        className="reveal"
        style={{
          padding: "80px 64px",
          background: "var(--bg)",
          maxWidth: "1400px",
          margin: "0 auto",
          boxSizing: "border-box",
        }}
      >
        <p
          style={{
            fontSize: "0.7rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--accent)",
            fontWeight: 700,
            marginBottom: "48px",
            fontFamily: "var(--font-body)",
          }}
        >
          Why earbase
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.1fr 0.9fr",
            gap: "24px",
            alignItems: "stretch",
          }}
        >
          {/* Left: tall dark card */}
          <div
            style={{
              background: "#1A1A1A",
              borderRadius: "var(--radius-lg)",
              padding: "56px 48px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              minHeight: "460px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflow: "hidden", borderRadius: "var(--radius-lg)" }}>
              <img
                src="/product-3.jpg"
                alt="Sony MDR-EX155 texture"
                style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.18 }}
              />
            </div>
            <div style={{ position: "relative", zIndex: 1 }}>
              <p
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(3rem, 5vw, 4.5rem)",
                  fontWeight: 700,
                  color: "#F7F7F7",
                  lineHeight: 1,
                  marginBottom: "16px",
                }}
              >
                40dB
              </p>
              <p
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.25rem",
                  fontStyle: "italic",
                  color: "var(--accent)",
                  marginBottom: "16px",
                }}
              >
                Noise Isolation
              </p>
              <p style={{ fontSize: "0.9rem", lineHeight: 1.7, color: "rgba(247,247,247,0.55)", maxWidth: "320px" }}>
                Our hand-picked earphones deliver studio-grade isolation — so you hear the music, not the world.
              </p>
            </div>
          </div>

          {/* Right: two stacked white cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {[
              {
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#B8922A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
                  </svg>
                ),
                label: "Sound Engineering",
                desc: "Every product passes our listening panel — tuned drivers, balanced frequency response, and real-world testing.",
              },
              {
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#B8922A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                ),
                label: "Fit Design",
                desc: "Anatomically chosen ear tips and wing sizes so your earphones stay put — from commute to marathon.",
              },
            ].map((card) => (
              <div
                key={card.label}
                style={{
                  background: "var(--surface)",
                  border: "1px solid rgba(184,146,42,0.22)",
                  borderRadius: "var(--radius-lg)",
                  padding: "40px 36px",
                  flex: 1,
                  transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(184,146,42,0.12)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{ marginBottom: "20px" }}>{card.icon}</div>
                <h3
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    color: "var(--text)",
                    marginBottom: "10px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {card.label}
                </h3>
                <p style={{ fontSize: "0.9rem", lineHeight: 1.7, color: "var(--muted)" }}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS (SIGNATURE ELEMENT) ── */}
      <section
        className="reveal"
        style={{
          background: "var(--surface)",
          padding: "80px 64px",
          maxWidth: "1400px",
          margin: "0 auto",
          boxSizing: "border-box",
        }}
      >
        <p
          style={{
            fontSize: "0.7rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--accent)",
            fontWeight: 700,
            marginBottom: "16px",
            fontFamily: "var(--font-body)",
          }}
        >
          The Process
        </p>
        <h2
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
            fontWeight: 700,
            fontStyle: "italic",
            letterSpacing: "-0.02em",
            color: "var(--text)",
            marginBottom: "56px",
          }}
        >
          How earbase works
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "32px",
          }}
        >
          {[
            {
              step: "01",
              title: "Browse & Choose",
              desc: "Explore our expert-curated catalogue of wired and wireless earphones from the world's leading audio brands.",
            },
            {
              step: "02",
              title: "Authenticate",
              desc: "Every item is sourced from authorised distributors. You get a brand invoice and warranty card with every order.",
            },
            {
              step: "03",
              title: "Fast Dispatch",
              desc: "Orders placed before 2 PM ship same day. Metro cities receive delivery in 1–2 business days.",
            },
            {
              step: "04",
              title: "Love It or Return It",
              desc: "30-day free returns, no questions asked. Our 2-year warranty has you covered long after delivery.",
            },
          ].map((step, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  border: "1px solid var(--accent)",
                  borderRadius: "var(--radius-sm)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-heading)",
                  fontSize: "1rem",
                  fontWeight: 700,
                  color: "var(--accent)",
                }}
              >
                {step.step}
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.125rem",
                  fontWeight: 700,
                  color: "var(--text)",
                  letterSpacing: "-0.01em",
                }}
              >
                {step.title}
              </h3>
              <p style={{ fontSize: "0.875rem", lineHeight: 1.7, color: "var(--muted)" }}>{step.desc}</p>
              {i < 3 && (
                <div style={{ width: "100%", height: "1px", background: "rgba(26,26,26,0.08)", marginTop: "8px" }} />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── EDITORIAL STORY SPLIT ── */}
      <section
        className="reveal"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          minHeight: "520px",
          background: "var(--bg)",
        }}
      >
        {/* Left: headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "80px 56px 80px 64px",
            background: "#F2EDE4",
          }}
        >
          <div style={{ width: "40px", height: "2px", background: "var(--accent)", marginBottom: "32px" }} />
          <h2
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
              fontWeight: 700,
              fontStyle: "italic",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              color: "var(--primary)",
              marginBottom: "24px",
            }}
          >
            Engineered for
            <br />
            the ear.
            <br />
            Built for the world.
          </h2>
          <p style={{ fontSize: "1rem", lineHeight: 1.8, color: "var(--muted)", maxWidth: "340px", marginBottom: "36px" }}>
            earbase is not a marketplace. We are editors. We test, we listen, and we only carry what we'd put in our own ears. Every product earns its place.
          </p>
          <button
            onClick={() => router.push("/shop")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "14px 32px",
              background: "var(--primary)",
              color: "#F7F7F7",
              border: "none",
              borderRadius: "var(--radius-md)",
              fontWeight: 600,
              fontSize: "0.9rem",
              cursor: "pointer",
              width: "fit-content",
              transition: "transform 0.15s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
            onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
          >
            Explore Collection
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Right: lifestyle image flush to edge */}
        <div style={{ overflow: "hidden", position: "relative", minHeight: "480px" }}>
          <img
            src="/product-4.jpg"
            alt="Samsung Galaxy Buds — lifestyle shot"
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

      {/* ── BESTSELLER HORIZONTAL RAIL ── */}
      <section
        className="reveal"
        style={{
          background: "#F5F5F5",
          padding: "72px 0",
        }}
      >
        <div style={{ padding: "0 64px", marginBottom: "40px" }}>
          <p
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--accent)",
              fontWeight: 700,
              marginBottom: "12px",
              fontFamily: "var(--font-body)",
            }}
          >
            Our Range
          </p>
          <h2
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
              fontWeight: 700,
              fontStyle: "italic",
              letterSpacing: "-0.02em",
              color: "var(--text)",
            }}
          >
            Best Sellers
          </h2>
        </div>

        {/* Horizontal scroll rail */}
        <div
          style={{
            display: "flex",
            gap: "24px",
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            padding: "0 64px 16px",
            scrollbarWidth: "none",
          }}
        >
          {products.map((p) => (
            <article
              key={p.id}
              onClick={() => router.push(`/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`)}
              style={{
                flex: "0 0 auto",
                width: "300px",
                scrollSnapAlign: "start",
                background: "var(--surface)",
                border: "1px solid rgba(26,26,26,0.1)",
                borderRadius: "var(--radius-md)",
                cursor: "pointer",
                overflow: "hidden",
                transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1)",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <div style={{ overflow: "hidden", aspectRatio: "4/3", background: "var(--bg)" }}>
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
              <div style={{ padding: "20px 20px 16px" }}>
                <h3
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    color: "var(--text)",
                    marginBottom: "6px",
                    lineHeight: 1.3,
                  }}
                >
                  {p.name}
                </h3>
                <p style={{ fontSize: "0.8rem", color: "var(--muted)", marginBottom: "14px", lineHeight: 1.5 }}>
                  {p.description}
                </p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: "var(--font-heading)", fontSize: "1.25rem", fontWeight: 700, color: "var(--accent)" }}>
                    ₹{p.price.toLocaleString("en-IN")}
                  </span>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleAddToCart(p); }}
                    style={{
                      padding: "8px 16px",
                      background: "var(--primary)",
                      color: "#F7F7F7",
                      border: "none",
                      borderRadius: "var(--radius-sm)",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "transform 0.15s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                    onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.96)")}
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

      {/* ── SOCIAL PROOF — asymmetric 3-col ── */}
      <section
        className="reveal"
        style={{
          background: "var(--surface)",
          padding: "80px 64px",
          maxWidth: "1400px",
          margin: "0 auto",
          boxSizing: "border-box",
        }}
      >
        <p
          style={{
            fontSize: "0.7rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--accent)",
            fontWeight: 700,
            marginBottom: "48px",
            fontFamily: "var(--font-body)",
          }}
        >
          Customer Reviews
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "32px",
            alignItems: "start",
          }}
        >
          {/* Dominant quote — left, spans conceptually 2 col */}
          <div
            style={{
              background: "var(--bg)",
              border: "1px solid rgba(184,146,42,0.15)",
              borderRadius: "var(--radius-lg)",
              padding: "48px 48px",
            }}
          >
            <div style={{ display: "flex", gap: "4px", marginBottom: "20px" }}>
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#B8922A" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <p
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.1rem, 2vw, 1.5rem)",
                fontStyle: "italic",
                lineHeight: 1.5,
                color: "var(--text)",
                marginBottom: "28px",
              }}
            >
              "{reviews[0].text}"
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <img
                src={reviews[0].avatar}
                alt={reviews[0].name}
                style={{ width: "44px", height: "44px", borderRadius: "50%", objectFit: "cover" }}
              />
              <div>
                <p style={{ fontWeight: 600, fontSize: "0.9rem", color: "var(--text)" }}>{reviews[0].name}</p>
                <p style={{ fontSize: "0.78rem", color: "var(--muted)" }}>{reviews[0].location}</p>
              </div>
            </div>
          </div>

          {/* Right: two stacked micro-reviews */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {reviews.slice(1).map((r, i) => (
              <div
                key={i}
                style={{
                  background: "var(--bg)",
                  border: "1px solid rgba(26,26,26,0.08)",
                  borderRadius: "var(--radius-md)",
                  padding: "28px 28px",
                }}
              >
                <div style={{ display: "flex", gap: "3px", marginBottom: "12px" }}>
                  {[...Array(r.rating)].map((_, si) => (
                    <svg key={si} width="14" height="14" viewBox="0 0 24 24" fill="#B8922A" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <p style={{ fontSize: "0.875rem", lineHeight: 1.6, color: "var(--text)", marginBottom: "14px", fontStyle: "italic" }}>
                  "{r.text}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <img
                    src={r.avatar}
                    alt={r.name}
                    style={{ width: "32px", height: "32px", borderRadius: "50%", objectFit: "cover" }}
                  />
                  <div>
                    <p style={{ fontWeight: 600, fontSize: "0.8rem", color: "var(--text)" }}>{r.name}</p>
                    <p style={{ fontSize: "0.7rem", color: "var(--muted)" }}>{r.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ACCORDION ── */}
      <section
        className="reveal"
        style={{
          background: "var(--bg)",
          padding: "80px 64px",
          maxWidth: "1400px",
          margin: "0 auto",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 2fr",
            gap: "64px",
            alignItems: "start",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "0.7rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--accent)",
                fontWeight: 700,
                marginBottom: "16px",
                fontFamily: "var(--font-body)",
              }}
            >
              Support
            </p>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
                fontWeight: 700,
                fontStyle: "italic",
                letterSpacing: "-0.02em",
                color: "var(--text)",
                lineHeight: 1.1,
                marginBottom: "20px",
              }}
            >
              Questions, answered.
            </h2>
            <p style={{ fontSize: "0.9rem", lineHeight: 1.7, color: "var(--muted)" }}>
              Everything you need to know about earbase — from orders to authenticity.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {faqs.map((faq, i) => (
              <div
                key={i}
                style={{
                  borderBottom: "1px solid rgba(26,26,26,0.1)",
                }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    background: "transparent",
                    border: "none",
                    padding: "24px 0",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    cursor: "pointer",
                    gap: "16px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.9375rem",
                      fontWeight: 600,
                      color: "var(--text)",
                      lineHeight: 1.4,
                    }}
                  >
                    {faq.q}
                  </span>
                  <span
                    style={{
                      flexShrink: 0,
                      width: "24px",
                      height: "24px",
                      border: "1px solid rgba(26,26,26,0.2)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "transform 0.2s ease",
                      transform: openFaq === i ? "rotate(45deg)" : "rotate(0deg)",
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--text)" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                {openFaq === i && (
                  <div style={{ paddingBottom: "24px" }}>
                    <p style={{ fontSize: "0.9rem", lineHeight: 1.75, color: "var(--muted)" }}>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER EMAIL CAPTURE ── */}
      <section
        className="reveal"
        style={{
          background: "var(--surface)",
          padding: "80px 64px",
          maxWidth: "1400px",
          margin: "0 auto",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "64px",
            alignItems: "center",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "0.7rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--accent)",
                fontWeight: 700,
                marginBottom: "16px",
                fontFamily: "var(--font-body)",
              }}
            >
              Stay in the loop
            </p>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
                fontWeight: 700,
                fontStyle: "italic",
                letterSpacing: "-0.02em",
                color: "var(--text)",
                lineHeight: 1.1,
                marginBottom: "16px",
              }}
            >
              New drops. First dibs.
            </h2>
            <p style={{ fontSize: "0.9rem", lineHeight: 1.7, color: "var(--muted)" }}>
              Exclusive deals, early access to new arrivals, and earphone buying guides — delivered to your inbox.
            </p>
          </div>

          <div>
            {subStatus === "done" ? (
              <div
                style={{
                  padding: "32px",
                  background: "var(--bg)",
                  border: "1px solid rgba(184,146,42,0.3)",
                  borderRadius: "var(--radius-md)",
                  textAlign: "center",
                }}
              >
                <p style={{ fontFamily: "var(--font-heading)", fontSize: "1.25rem", fontStyle: "italic", color: "var(--text)", marginBottom: "8px" }}>
                  You're in.
                </p>
                <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>Watch your inbox for earbase exclusives.</p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{
                    padding: "16px 20px",
                    background: "var(--bg)",
                    border: "1px solid rgba(26,26,26,0.15)",
                    borderRadius: "var(--radius-md)",
                    fontSize: "0.9375rem",
                    fontFamily: "var(--font-body)",
                    color: "var(--text)",
                    outline: "none",
                    width: "100%",
                    boxSizing: "border-box",
                  }}
                />
                <button
                  type="submit"
                  disabled={subStatus === "loading"}
                  style={{
                    padding: "16px 32px",
                    background: "var(--accent)",
                    color: "#1A1A1A",
                    border: "none",
                    borderRadius: "var(--radius-md)",
                    fontWeight: 700,
                    fontSize: "0.9375rem",
                    cursor: subStatus === "loading" ? "not-allowed" : "pointer",
                    transition: "transform 0.15s ease",
                    opacity: subStatus === "loading" ? 0.7 : 1,
                    letterSpacing: "0.02em",
                  }}
                  onMouseEnter={(e) => { if (subStatus !== "loading") e.currentTarget.style.transform = "scale(1.02)"; }}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                  onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                >
                  {subStatus === "loading" ? "Subscribing…" : "Subscribe"}
                </button>
                {subStatus === "error" && (
                  <p style={{ fontSize: "0.8rem", color: "#c0392b" }}>Something went wrong. Please try again.</p>
                )}
                <p style={{ fontSize: "0.75rem", color: "var(--muted)", lineHeight: 1.5 }}>
                  No spam. Unsubscribe at any time. We respect your inbox.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── FOOTER CTA BAND ── */}
      <section
        className="reveal"
        style={{
          background: "#1A1A1A",
          padding: "96px 64px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: "0.7rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(184,146,42,0.7)",
            fontWeight: 700,
            fontFamily: "var(--font-body)",
            marginBottom: "24px",
          }}
        >
          earbase
        </p>
        <h2
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            fontWeight: 700,
            fontStyle: "italic",
            letterSpacing: "-0.02em",
            color: "#F7F7F7",
            lineHeight: 1.1,
            marginBottom: "40px",
          }}
        >
          Hear More. Feel More.
        </h2>
        <button
          onClick={() => router.push("/shop")}
          style={{
            padding: "18px 56px",
            background: "var(--accent)",
            color: "#1A1A1A",
            border: "none",
            borderRadius: "var(--radius-md)",
            fontWeight: 700,
            fontSize: "1rem",
            cursor: "pointer",
            letterSpacing: "0.04em",
            transition: "transform 0.15s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
          onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
        >
          Shop Now
        </button>
      </section>

      <Footer />
    </div>
  );
}