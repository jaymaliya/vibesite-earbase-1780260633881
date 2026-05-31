"use client";
import React from "react";
import { useRouter } from "next/navigation";

export default function Footer() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <footer
      style={{
        backgroundColor: "var(--bg)",
        borderTop: "1px solid rgba(26,26,26,0.10)",
        paddingTop: "64px",
        paddingBottom: "40px",
        fontFamily: "var(--font-body)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        {/* Top grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "48px",
            paddingBottom: "56px",
            borderBottom: "1px solid rgba(26,26,26,0.08)",
          }}
          className="footer-grid"
        >
          {/* Column 1 — Brand */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <img
              src="/logo.png"
              alt="earbase logo"
              style={{ height: "32px", objectFit: "contain", opacity: 0.85, alignSelf: "flex-start" }}
            />
            <p
              style={{
                color: "var(--muted)",
                fontSize: "0.875rem",
                lineHeight: 1.7,
                maxWidth: "260px",
                margin: 0,
              }}
            >
              We sell good vibes. Premium audio crafted for those who already know they have good taste.
            </p>
            <p
              style={{
                color: "var(--muted)",
                fontSize: "0.8rem",
                margin: 0,
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              {/* India flag inline SVG */}
              <svg
                width="16"
                height="12"
                viewBox="0 0 16 12"
                fill="none"
                aria-hidden="true"
                style={{ flexShrink: 0 }}
              >
                <rect width="16" height="4" fill="#FF9933" />
                <rect y="4" width="16" height="4" fill="#FFFFFF" />
                <rect y="8" width="16" height="4" fill="#138808" />
                <circle cx="8" cy="6" r="1.2" fill="#000080" />
              </svg>
              Made in India · Shipping across India
            </p>
            {/* Contact email */}
            <a
              href="mailto:maliyajay77@gmail.com"
              style={{
                color: "var(--accent)",
                fontSize: "0.85rem",
                fontWeight: 500,
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                transition: "opacity 0.2s cubic-bezier(0.4,0,0.2,1)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.opacity = "0.75";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.opacity = "1";
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              maliyajay77@gmail.com
            </a>
          </div>

          {/* Column 2 — Quick Links */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <h3
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "1rem",
                fontWeight: 600,
                color: "var(--text)",
                margin: "0 0 8px 0",
                letterSpacing: "0.01em",
              }}
            >
              Quick Links
            </h3>
            {[
              { label: "Home", path: "/" },
              { label: "Shop", path: "/shop" },
            ].map(({ label, path }) => (
              <FooterLink key={label} label={label} onClick={() => router.push(path)} />
            ))}
            {[
              { label: "About Us", action: () => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }) },
              { label: "Custom Orders", action: () => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }) },
            ].map(({ label, action }) => (
              <FooterLink key={label} label={label} onClick={action} />
            ))}
          </div>

          {/* Column 3 — Newsletter */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h3
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "1rem",
                fontWeight: 600,
                color: "var(--text)",
                margin: "0 0 4px 0",
                letterSpacing: "0.01em",
              }}
            >
              Stay in the Loop
            </h3>
            <p
              style={{
                color: "var(--muted)",
                fontSize: "0.85rem",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              New drops, exclusive offers &amp; good vibes — straight to your inbox.
            </p>

            {status === "success" ? (
              <div
                style={{
                  padding: "14px 16px",
                  backgroundColor: "rgba(184,146,42,0.10)",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid rgba(184,146,42,0.25)",
                  color: "var(--accent)",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                }}
              >
                Thanks! We'll be in touch.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                style={{ display: "flex", flexDirection: "column", gap: "10px" }}
                noValidate
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  aria-label="Email address for newsletter"
                  style={{
                    padding: "12px 16px",
                    borderRadius: "var(--radius-md)",
                    border: "1px solid rgba(26,26,26,0.15)",
                    backgroundColor: "var(--surface)",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.875rem",
                    color: "var(--text)",
                    outline: "none",
                    width: "100%",
                    boxSizing: "border-box",
                    transition: "border-color 0.2s cubic-bezier(0.4,0,0.2,1)",
                  }}
                  onFocus={(e) => {
                    (e.target as HTMLInputElement).style.borderColor = "var(--accent)";
                  }}
                  onBlur={(e) => {
                    (e.target as HTMLInputElement).style.borderColor = "rgba(26,26,26,0.15)";
                  }}
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  aria-label="Subscribe to newsletter"
                  style={{
                    padding: "12px 24px",
                    backgroundColor: status === "loading" ? "rgba(26,26,26,0.5)" : "var(--primary)",
                    color: "#fff",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    border: "none",
                    borderRadius: "var(--radius-md)",
                    cursor: status === "loading" ? "not-allowed" : "pointer",
                    transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.25s cubic-bezier(0.4,0,0.2,1)",
                    textTransform: "uppercase",
                  }}
                  onMouseEnter={(e) => {
                    if (status !== "loading") {
                      (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
                  }}
                  onMouseDown={(e) => {
                    if (status !== "loading") {
                      (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.98)";
                    }
                  }}
                  onMouseUp={(e) => {
                    if (status !== "loading") {
                      (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)";
                    }
                  }}
                  onFocus={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.outline = "2px solid var(--accent)";
                    (e.currentTarget as HTMLButtonElement).style.outlineOffset = "2px";
                  }}
                  onBlur={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.outline = "none";
                  }}
                >
                  {status === "loading" ? "Subscribing…" : "Subscribe"}
                </button>
                {status === "error" && (
                  <p
                    style={{
                      color: "#D94F4F",
                      fontSize: "0.8rem",
                      margin: 0,
                    }}
                  >
                    Something went wrong. Please try again.
                  </p>
                )}
              </form>
            )}

            {/* Social Icons */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                marginTop: "8px",
              }}
            >
              <SocialLink
                href="https://instagram.com"
                label="Follow earbase on Instagram"
                icon={
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                }
              />
              <SocialLink
                href="https://twitter.com"
                label="Follow earbase on Twitter"
                icon={
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                  </svg>
                }
              />
              <SocialLink
                href="https://wa.me/917000000000"
                label="Chat with earbase on WhatsApp"
                icon={
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                }
              />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            paddingTop: "32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <p
            style={{
              color: "var(--muted)",
              fontSize: "0.8rem",
              margin: 0,
            }}
          >
            © {new Date().getFullYear()} earbase. All rights reserved.
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "24px",
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                color: "var(--muted)",
                fontSize: "0.78rem",
                display: "flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--muted)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              Secure UPI &amp; Card Payments
            </span>
            <span
              style={{
                color: "var(--muted)",
                fontSize: "0.78rem",
                display: "flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--muted)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="1" y="3" width="15" height="13" rx="1" />
                <path d="M16 8h4l3 3v5h-7V8z" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
              Free Shipping above ₹999
            </span>
          </div>
        </div>
      </div>

      <FooterResponsiveStyles />
    </footer>
  );
}

// ── Sub-components ──────────────────────────────────────────────────────────

interface FooterLinkProps {
  label: string;
  onClick: () => void;
}

function FooterLink({ label, onClick }: FooterLinkProps) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: 0,
        fontFamily: "var(--font-body)",
        fontSize: "0.875rem",
        color: hovered ? "var(--accent)" : "var(--muted)",
        textAlign: "left",
        display: "flex",
        alignItems: "center",
        gap: "6px",
        transition: "color 0.2s cubic-bezier(0.4,0,0.2,1), transform 0.25s cubic-bezier(0.4,0,0.2,1)",
        transform: hovered ? "translateX(4px)" : "translateX(0)",
        outline: "none",
      }}
    >
      <span
        style={{
          width: "4px",
          height: "4px",
          borderRadius: "50%",
          backgroundColor: hovered ? "var(--accent)" : "var(--muted)",
          flexShrink: 0,
          transition: "background-color 0.2s cubic-bezier(0.4,0,0.2,1)",
        }}
        aria-hidden="true"
      />
      {label}
    </button>
  );
}

interface SocialLinkProps {
  href: string;
  label: string;
  icon: React.ReactNode;
}

function SocialLink({ href, label, icon }: SocialLinkProps) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "36px",
        height: "36px",
        borderRadius: "var(--radius-md)",
        backgroundColor: hovered ? "var(--primary)" : "rgba(26,26,26,0.07)",
        color: hovered ? "#fff" : "var(--muted)",
        textDecoration: "none",
        flexShrink: 0,
        transition: "background-color 0.25s cubic-bezier(0.4,0,0.2,1), color 0.25s cubic-bezier(0.4,0,0.2,1), transform 0.25s cubic-bezier(0.4,0,0.2,1)",
        transform: hovered ? "translateY(-2px)" : "translateY(0)",
        outline: "none",
      }}
    >
      {icon}
    </a>
  );
}

function FooterResponsiveStyles() {
  React.useEffect(() => {
    const id = "earbase-footer-responsive";
    if (document.getElementById(id)) return;
    const el = document.createElement("style");
    el.id = id;
    el.textContent = `
      @media (max-width: 768px) {
        .footer-grid {
          grid-template-columns: 1fr !important;
          gap: 40px !important;
        }
      }
    `;
    document.head.appendChild(el);
    return () => {
      const existing = document.getElementById(id);
      if (existing) existing.remove();
    };
  }, []);
  return null;
}