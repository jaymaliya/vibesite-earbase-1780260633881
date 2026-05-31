"use client";
export const dynamic = 'force-dynamic';

import { Suspense, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { useCart } from "../../components/CartContext";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const allProducts = [
  {
    id: 1,
    img: "/product-1.jpg",
    name: "Apple EarPods (3.5mm Headphone Plug)",
    description: "Classic Apple sound, straight from the box.",
    price: 499,
    specs: [
      { label: "Connector", value: "3.5mm headphone jack" },
      { label: "Mic", value: "Built-in with noise cancellation" },
      { label: "In-line Controls", value: "Volume up/down, call/music control" },
      { label: "Cable Length", value: "1.2 m" },
      { label: "Driver", value: "Custom dynamic driver" },
    ],
  },
  {
    id: 2,
    img: "/product-2.jpg",
    name: "Bose SoundSport Free",
    description: "True wireless freedom built for active lives.",
    price: 499,
    specs: [
      { label: "Battery Life", value: "5 hrs (15 hrs with case)" },
      { label: "Bluetooth", value: "Bluetooth 5.0" },
      { label: "Water Resistance", value: "IPX4 sweat & weather resistant" },
      { label: "ANC", value: "No" },
      { label: "Charging", value: "Micro-USB charging case" },
    ],
  },
  {
    id: 3,
    img: "/product-3.jpg",
    name: "Sony MDR-EX155 In-Ear Headphones",
    description: "Deep bass, pure sound, all-day comfort.",
    price: 499,
    specs: [
      { label: "Connector", value: "3.5mm headphone jack" },
      { label: "Driver", value: "9mm dynamic driver" },
      { label: "Frequency Response", value: "5 Hz – 23,000 Hz" },
      { label: "Cable Length", value: "1.2 m" },
      { label: "Mic", value: "No" },
    ],
  },
  {
    id: 4,
    img: "/product-4.jpg",
    name: "Samsung Galaxy Buds Tuned by AKG (EO-IG955)",
    description: "AKG-tuned precision sound for Galaxy users.",
    price: 499,
    specs: [
      { label: "Connector", value: "USB-C" },
      { label: "Driver", value: "AKG-tuned dynamic driver" },
      { label: "Mic", value: "Built-in with voice assistant support" },
      { label: "In-line Controls", value: "Volume, playback & call control" },
      { label: "Cable Length", value: "1.2 m" },
    ],
  },
];

const reviews = [
  {
    name: "Ananya K.",
    location: "Mumbai",
    date: "March 2025",
    rating: 5,
    text: "Exceptional sound quality. The packaging was pristine and delivery was next morning. earbase is the only place I'll buy audio gear from now on.",
  },
  {
    name: "Rohan V.",
    location: "Bengaluru",
    date: "February 2025",
    rating: 5,
    text: "100% authentic product, sealed box. Sounds exactly as described. Would buy again.",
  },
  {
    name: "Meera S.",
    location: "Delhi",
    date: "January 2025",
    rating: 4,
    text: "Great value, fast shipping. The earphones are incredibly comfortable for long sessions.",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <span style={{ color: "var(--accent)", letterSpacing: "2px", fontSize: "0.9rem" }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i}>{i < count ? "★" : "☆"}</span>
      ))}
    </span>
  );
}

function ProductContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { addItem } = useCart() ?? { addItem: () => {} };

  const paramImg = searchParams.get("img") ? decodeURIComponent(searchParams.get("img")!) : null;
  const paramName = searchParams.get("name") ? decodeURIComponent(searchParams.get("name")!) : null;
  const paramPrice = searchParams.get("price") ? Number(searchParams.get("price")) : null;

  const displayImg = paramImg ?? "/product-1.jpg";
  const displayName = paramName ?? allProducts[0].name;
  const displayPrice = paramPrice ?? allProducts[0].price;

  const matchedProduct = allProducts.find((p) => p.name === displayName) ?? allProducts[0];
  const productSpecs = matchedProduct.specs;

  const relatedProducts = allProducts.filter((p) => p.name !== displayName);

  const [quantity, setQuantity] = useState(1);
  const [addedCart, setAddedCart] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const styleEl = document.createElement("style");
    styleEl.innerHTML = `
      .reveal {}
      .will-reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.7s cubic-bezier(0.4,0,0.2,1), transform 0.7s cubic-bezier(0.4,0,0.2,1); }
      .will-reveal.visible { opacity: 1; transform: translateY(0); }
      @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
      .marquee-track { animation: marquee 22s linear infinite; }
      .spec-row:not(:last-child) { border-bottom: 1px solid rgba(26,26,26,0.1); }
    `;
    document.head.appendChild(styleEl);
    return () => document.head.removeChild(styleEl);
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

  function handleAddToCart() {
    addItem({
      id: String(matchedProduct.id),
      name: displayName,
      price: displayPrice,
      quantity,
      image: displayImg,
    });
    setAddedCart(true);
    setTimeout(() => setAddedCart(false), 1500);
  }

  function handleBuyNow() {
    addItem({
      id: String(matchedProduct.id),
      name: displayName,
      price: displayPrice,
      quantity,
      image: displayImg,
    });
    router.push("/checkout");
  }

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", fontFamily: "var(--font-body)" }}>
      <Navbar />

      {/* ── HERO: Asymmetric Split ── */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "45fr 55fr",
          minHeight: isMobile ? "auto" : "88vh",
          alignItems: "stretch",
          paddingTop: isMobile ? "80px" : "96px",
          maxWidth: "1400px",
          margin: "0 auto",
          gap: 0,
        }}
      >
        {/* Left — text column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: isMobile ? "40px 24px 32px" : "64px 56px 64px 48px",
          }}
        >
          {/* Eyebrow */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.68rem",
              fontWeight: 600,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: "20px",
            }}
          >
            earbase — curated audio
          </p>

          {/* Gold rule */}
          <div
            style={{
              width: "48px",
              height: "2px",
              background: "var(--accent)",
              marginBottom: "24px",
            }}
          />

          {/* Headline */}
          <h1
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: isMobile ? "clamp(1.9rem, 7vw, 2.8rem)" : "clamp(2.4rem, 3.5vw, 3.6rem)",
              fontWeight: 700,
              letterSpacing: "-0.025em",
              lineHeight: 1.08,
              color: "var(--text)",
              marginBottom: "20px",
              maxWidth: "480px",
            }}
          >
            {displayName}
          </h1>

          {/* Description */}
          <p
            style={{
              fontSize: "1.05rem",
              lineHeight: 1.75,
              color: "var(--muted)",
              marginBottom: "28px",
              maxWidth: "380px",
            }}
          >
            {matchedProduct.description}
          </p>

          {/* Trust strip */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "16px",
              marginBottom: "32px",
              fontSize: "0.78rem",
              letterSpacing: "0.04em",
              color: "var(--muted)",
              fontWeight: 500,
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              2-Year Warranty
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              100% Authentic
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 5v3h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
              Free Delivery ₹499+
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
              30-Day Returns
            </span>
          </div>

          {/* Star rating */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "32px" }}>
            <StarRating count={5} />
            <span style={{ fontSize: "0.82rem", color: "var(--muted)", fontWeight: 500 }}>
              4.9 · 10,000+ reviews
            </span>
          </div>

          {/* Price */}
          <div style={{ marginBottom: "28px" }}>
            <span
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "2.4rem",
                fontWeight: 700,
                color: "var(--accent)",
                letterSpacing: "-0.02em",
              }}
            >
              ₹{displayPrice.toLocaleString("en-IN")}
            </span>
            <span
              style={{
                marginLeft: "10px",
                fontSize: "0.82rem",
                color: "var(--muted)",
                fontWeight: 500,
              }}
            >
              incl. all taxes
            </span>
          </div>

          {/* Quantity */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "28px" }}>
            <span style={{ fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--muted)" }}>Qty</span>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                border: "1px solid rgba(26,26,26,0.18)",
                borderRadius: "var(--radius-sm)",
                overflow: "hidden",
                background: "var(--surface)",
              }}
            >
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                style={{
                  width: "40px",
                  height: "40px",
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  fontSize: "1.1rem",
                  color: "var(--text)",
                  fontWeight: 500,
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#F0F0F0")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                −
              </button>
              <span
                style={{
                  width: "44px",
                  textAlign: "center",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  color: "var(--text)",
                  borderLeft: "1px solid rgba(26,26,26,0.12)",
                  borderRight: "1px solid rgba(26,26,26,0.12)",
                  lineHeight: "40px",
                }}
              >
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                style={{
                  width: "40px",
                  height: "40px",
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  fontSize: "1.1rem",
                  color: "var(--text)",
                  fontWeight: 500,
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#F0F0F0")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                +
              </button>
            </div>
          </div>

          {/* CTAs — visible on desktop */}
          {!isMobile && (
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <button
                onClick={handleAddToCart}
                style={{
                  padding: "15px 36px",
                  borderRadius: "var(--radius-md)",
                  border: "2px solid var(--primary)",
                  background: "transparent",
                  color: "var(--text)",
                  fontFamily: "var(--font-body)",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  letterSpacing: "0.06em",
                  cursor: "pointer",
                  transition: "transform 0.15s ease, background 0.2s",
                  textTransform: "uppercase",
                  minWidth: "180px",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.02)";
                  e.currentTarget.style.background = "rgba(26,26,26,0.06)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.background = "transparent";
                }}
                onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              >
                {addedCart ? "Added ✓" : "Add to Cart"}
              </button>

              <button
                onClick={handleBuyNow}
                style={{
                  padding: "15px 36px",
                  borderRadius: "var(--radius-md)",
                  border: "none",
                  background: "var(--accent)",
                  color: "#FFFFFF",
                  fontFamily: "var(--font-body)",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  letterSpacing: "0.06em",
                  cursor: "pointer",
                  transition: "transform 0.15s ease",
                  textTransform: "uppercase",
                  minWidth: "180px",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              >
                Buy Now
              </button>
            </div>
          )}
        </div>

        {/* Right — product image, bleeds to edge */}
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            background: "var(--surface)",
            minHeight: isMobile ? "320px" : "auto",
            borderRadius: isMobile ? "0" : "0 0 0 var(--radius-lg)",
          }}
        >
          <img
            src={displayImg}
            alt={displayName}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              display: "block",
              transition: "transform 0.7s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          />
          {/* Subtle vignette bottom */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "120px",
              background: "linear-gradient(to top, rgba(26,26,26,0.18), transparent)",
              pointerEvents: "none",
            }}
          />
        </div>
      </section>

      {/* ── MARQUEE TRUST STRIP ── */}
      <div
        className="reveal"
        style={{
          overflow: "hidden",
          borderTop: "1px solid rgba(26,26,26,0.1)",
          borderBottom: "1px solid rgba(26,26,26,0.1)",
          background: "var(--surface)",
          padding: "18px 0",
        }}
      >
        <div className="marquee-track" style={{ display: "flex", gap: "0", whiteSpace: "nowrap" }}>
          {[...Array(2)].map((_, rep) => (
            <span key={rep} style={{ display: "inline-flex", alignItems: "center", gap: "0" }}>
              {["Free Returns", "2-Year Warranty", "10K+ Reviews", "Same-Day Dispatch", "Expert-Curated", "100% Authentic"].map((item, i) => (
                <span key={i} style={{ display: "inline-flex", alignItems: "center" }}>
                  <span
                    style={{
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "var(--text)",
                      padding: "0 32px",
                    }}
                  >
                    {item}
                  </span>
                  <span style={{ color: "var(--accent)", fontSize: "0.8rem", fontWeight: 700 }}>—</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ── SPECS GRID (asymmetric split) ── */}
      {productSpecs.length > 0 && (
        <section
          className="reveal"
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: isMobile ? "56px 24px" : "96px 48px",
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
            gap: isMobile ? "40px" : "80px",
            alignItems: "start",
          }}
        >
          {/* Left — section headline */}
          <div>
            <p
              style={{
                fontSize: "0.68rem",
                fontWeight: 700,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--accent)",
                marginBottom: "16px",
              }}
            >
              Technical Specifications
            </p>
            <div style={{ width: "40px", height: "2px", background: "var(--accent)", marginBottom: "24px" }} />
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: isMobile ? "2rem" : "clamp(2rem,3vw,3rem)",
                fontWeight: 700,
                letterSpacing: "-0.025em",
                lineHeight: 1.1,
                color: "var(--text)",
                marginBottom: "16px",
              }}
            >
              Engineered to spec.
            </h2>
            <p style={{ fontSize: "1rem", lineHeight: 1.7, color: "var(--muted)", maxWidth: "340px" }}>
              Every detail matters. Here's what's inside the box and how it performs — no marketing fluff.
            </p>
          </div>

          {/* Right — specs */}
          <div
            style={{
              background: "var(--surface)",
              borderRadius: "var(--radius-lg)",
              border: "1px solid rgba(26,26,26,0.1)",
              overflow: "hidden",
            }}
          >
            {productSpecs.map((spec, i) => (
              <div
                key={i}
                className="spec-row"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  padding: "20px 28px",
                  borderBottom: i < productSpecs.length - 1 ? "1px solid rgba(26,26,26,0.08)" : "none",
                }}
              >
                <span
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--muted)",
                  }}
                >
                  {spec.label}
                </span>
                <span style={{ fontSize: "0.92rem", fontWeight: 500, color: "var(--text)", lineHeight: 1.5 }}>
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── REVIEWS — Asymmetric 3-col ── */}
      <section
        className="reveal"
        style={{
          background: "var(--surface)",
          borderTop: "1px solid rgba(26,26,26,0.08)",
          borderBottom: "1px solid rgba(26,26,26,0.08)",
          padding: isMobile ? "56px 24px" : "96px 48px",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          {/* Section header */}
          <div style={{ marginBottom: "56px" }}>
            <p
              style={{
                fontSize: "0.68rem",
                fontWeight: 700,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--accent)",
                marginBottom: "12px",
              }}
            >
              Customer Reviews
            </p>
            <div style={{ width: "40px", height: "2px", background: "var(--accent)", marginBottom: "20px" }} />
            <div style={{ display: "flex", alignItems: "baseline", gap: "20px", flexWrap: "wrap" }}>
              <h2
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: isMobile ? "1.8rem" : "2.4rem",
                  fontWeight: 700,
                  letterSpacing: "-0.025em",
                  color: "var(--text)",
                }}
              >
                What people are saying
              </h2>
              <span
                style={{
                  fontSize: "0.82rem",
                  color: "var(--muted)",
                  fontWeight: 500,
                }}
              >
                4.9 average · 10,000+ verified purchases
              </span>
            </div>
          </div>

          {/* Asymmetric reviews grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr 1fr",
              gap: "24px",
              alignItems: "start",
            }}
          >
            {/* Dominant left review */}
            <div
              style={{
                gridColumn: isMobile ? "1" : "1 / 3",
                background: "var(--bg)",
                border: "1px solid rgba(26,26,26,0.1)",
                borderRadius: "var(--radius-lg)",
                padding: isMobile ? "28px 24px" : "40px 48px",
              }}
            >
              <StarRating count={reviews[0].rating} />
              <blockquote
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: isMobile ? "1.3rem" : "1.7rem",
                  fontStyle: "italic",
                  fontWeight: 400,
                  lineHeight: 1.45,
                  color: "var(--text)",
                  margin: "20px 0 28px",
                  borderLeft: "3px solid var(--accent)",
                  paddingLeft: "24px",
                }}
              >
                "{reviews[0].text}"
              </blockquote>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    background: "var(--accent)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    flexShrink: 0,
                  }}
                >
                  {reviews[0].name[0]}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "0.9rem", color: "var(--text)" }}>
                    {reviews[0].name}
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "var(--muted)" }}>
                    {reviews[0].location} · {reviews[0].date}
                  </div>
                </div>
              </div>
            </div>

            {/* Stacked right reviews */}
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {reviews.slice(1).map((rev, i) => (
                <div
                  key={i}
                  style={{
                    background: "var(--bg)",
                    border: "1px solid rgba(26,26,26,0.1)",
                    borderRadius: "var(--radius-md)",
                    padding: "24px 24px",
                  }}
                >
                  <StarRating count={rev.rating} />
                  <p
                    style={{
                      fontSize: "0.9rem",
                      lineHeight: 1.65,
                      color: "var(--text)",
                      margin: "12px 0 16px",
                    }}
                  >
                    "{rev.text}"
                  </p>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        background: "rgba(184,146,42,0.18)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "var(--accent)",
                        fontWeight: 700,
                        fontSize: "0.8rem",
                        flexShrink: 0,
                      }}
                    >
                      {rev.name[0]}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "0.82rem", color: "var(--text)" }}>{rev.name}</div>
                      <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
                        {rev.location} · {rev.date}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── YOU MIGHT ALSO LIKE — Horizontal Rail ── */}
      <section
        className="reveal"
        style={{
          background: "var(--bg)",
          padding: isMobile ? "56px 0" : "96px 0",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: isMobile ? "0 24px" : "0 48px" }}>
          <p
            style={{
              fontSize: "0.68rem",
              fontWeight: 700,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: "12px",
            }}
          >
            You Might Also Like
          </p>
          <div style={{ width: "40px", height: "2px", background: "var(--accent)", marginBottom: "20px" }} />
          <h2
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: isMobile ? "1.8rem" : "2.2rem",
              fontWeight: 700,
              letterSpacing: "-0.025em",
              color: "var(--text)",
              marginBottom: "40px",
            }}
          >
            More from the collection
          </h2>
        </div>

        {/* Horizontal scrolling rail */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            paddingLeft: isMobile ? "24px" : "48px",
            paddingRight: isMobile ? "24px" : "48px",
            paddingBottom: "8px",
            scrollbarWidth: "none",
          }}
        >
          {relatedProducts.map((p) => (
            <article
              key={p.id}
              onClick={() =>
                router.push(
                  `/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`
                )
              }
              style={{
                flex: "0 0 auto",
                width: isMobile ? "260px" : "300px",
                scrollSnapAlign: "start",
                background: "var(--surface)",
                border: "1px solid rgba(26,26,26,0.1)",
                borderRadius: "var(--radius-md)",
                cursor: "pointer",
                transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 16px 40px -12px rgba(184,146,42,0.22)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{ overflow: "hidden", aspectRatio: "4/3", background: "var(--bg)" }}>
                <img
                  src={p.img}
                  alt={p.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.6s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />
              </div>
              <div style={{ padding: "20px 20px 24px" }}>
                <h3
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    color: "var(--text)",
                    lineHeight: 1.4,
                    marginBottom: "8px",
                  }}
                >
                  {p.name}
                </h3>
                <p style={{ fontSize: "0.78rem", color: "var(--muted)", marginBottom: "16px", lineHeight: 1.5 }}>
                  {p.description}
                </p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "1.1rem",
                      fontWeight: 700,
                      color: "var(--accent)",
                    }}
                  >
                    ₹{p.price.toLocaleString("en-IN")}
                  </span>
                  <span
                    style={{
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "var(--muted)",
                      textDecoration: "underline",
                      textDecorationColor: "rgba(138,138,138,0.4)",
                    }}
                  >
                    View →
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── FOOTER CTA BAND ── */}
      <section
        className="reveal"
        style={{
          background: "var(--primary)",
          padding: isMobile ? "64px 24px" : "96px 48px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: "0.68rem",
            fontWeight: 700,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: "20px",
          }}
        >
          earbase
        </p>
        <h2
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: isMobile ? "2.2rem" : "clamp(2.5rem, 4vw, 4rem)",
            fontWeight: 700,
            fontStyle: "italic",
            letterSpacing: "-0.02em",
            color: "#F7F7F7",
            marginBottom: "36px",
            lineHeight: 1.1,
          }}
        >
          Hear More. Feel More.
        </h2>
        <button
          onClick={() => router.push("/shop")}
          style={{
            padding: "16px 48px",
            background: "var(--accent)",
            border: "none",
            borderRadius: "var(--radius-md)",
            color: "#FFFFFF",
            fontFamily: "var(--font-body)",
            fontWeight: 700,
            fontSize: "0.85rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            cursor: "pointer",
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

      {/* ── STICKY MOBILE BOTTOM BAR ── */}
      {isMobile && (
        <div
          style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "14px 20px",
            background: "var(--surface)",
            borderTop: "1px solid rgba(26,26,26,0.12)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 100,
            gap: "12px",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "1.4rem",
                fontWeight: 700,
                color: "var(--accent)",
                lineHeight: 1,
              }}
            >
              ₹{displayPrice.toLocaleString("en-IN")}
            </div>
            <div style={{ fontSize: "0.7rem", color: "var(--muted)", marginTop: "2px" }}>incl. taxes</div>
          </div>
          <div style={{ display: "flex", gap: "10px", flex: 1, justifyContent: "flex-end" }}>
            <button
              onClick={handleAddToCart}
              style={{
                padding: "13px 20px",
                border: "2px solid var(--primary)",
                borderRadius: "var(--radius-md)",
                background: "transparent",
                color: "var(--text)",
                fontFamily: "var(--font-body)",
                fontWeight: 600,
                fontSize: "0.8rem",
                letterSpacing: "0.06em",
                cursor: "pointer",
                textTransform: "uppercase",
                whiteSpace: "nowrap",
              }}
            >
              {addedCart ? "Added ✓" : "Add to Cart"}
            </button>
            <button
              onClick={handleBuyNow}
              style={{
                padding: "13px 20px",
                border: "none",
                borderRadius: "var(--radius-md)",
                background: "var(--accent)",
                color: "#FFFFFF",
                fontFamily: "var(--font-body)",
                fontWeight: 600,
                fontSize: "0.8rem",
                letterSpacing: "0.06em",
                cursor: "pointer",
                textTransform: "uppercase",
                whiteSpace: "nowrap",
              }}
            >
              Buy Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProductPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "var(--bg)" }} />}>
      <ProductContent />
    </Suspense>
  );
}