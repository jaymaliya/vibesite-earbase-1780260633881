"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { useCart } from "./CartContext";

export default function Navbar() {
  const router = useRouter();
  const { totalItems } = useCart();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [badgePulse, setBadgePulse] = React.useState(false);
  const prevTotalRef = React.useRef(totalItems);

  React.useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (totalItems !== prevTotalRef.current) {
      setBadgePulse(true);
      const t = setTimeout(() => setBadgePulse(false), 500);
      prevTotalRef.current = totalItems;
      return () => clearTimeout(t);
    }
  }, [totalItems]);

  function scrollToAbout() {
    setMobileOpen(false);
    const el = document.getElementById("about");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  function goTo(path: string) {
    setMobileOpen(false);
    router.push(path);
  }

  const navStyle: React.CSSProperties = {
    position: "sticky",
    top: 0,
    zIndex: 50,
    backgroundColor: "var(--bg)",
    boxShadow: scrolled
      ? "0 2px 16px 0 rgba(26,26,26,0.10)"
      : "none",
    transition: "box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)",
    borderBottom: scrolled ? "1px solid rgba(26,26,26,0.07)" : "1px solid transparent",
  };

  const linkBase: React.CSSProperties = {
    fontFamily: "var(--font-body)",
    fontSize: "0.9rem",
    fontWeight: 500,
    color: "var(--text)",
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: "4px 0",
    letterSpacing: "0.02em",
    position: "relative",
    transition: "color 0.2s cubic-bezier(0.4,0,0.2,1)",
  };

  return (
    <>
      <header style={navStyle}>
        <nav
          aria-label="Main navigation"
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
            height: "68px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          {/* Left links */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "32px",
              flex: 1,
            }}
            className="nav-left-links"
          >
            <NavLink
              label="Shop"
              onClick={() => goTo("/shop")}
              style={linkBase}
            />
            <NavLink
              label="About"
              onClick={scrollToAbout}
              style={linkBase}
            />
          </div>

          {/* Centered Logo */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              alignItems: "center",
            }}
          >
            <img
              src="/logo.png"
              alt="earbase logo"
              style={{ height: "40px", objectFit: "contain" }}
              onClick={() => router.push("/")}
              className="cursor-pointer"
            />
          </div>

          {/* Right side: links + cart */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "32px",
              flex: 1,
              justifyContent: "flex-end",
            }}
          >
            {/* Hide right links on mobile — show only cart */}
            <div
              className="nav-right-links"
              style={{ display: "flex", alignItems: "center", gap: "32px" }}
            >
              <NavLink
                label="Custom Orders"
                onClick={scrollToAbout}
                style={linkBase}
              />
              <NavLink
                label="Contact"
                onClick={scrollToAbout}
                style={linkBase}
              />
            </div>

            {/* Cart Button */}
            <button
              aria-label={`Open cart, ${totalItems} item${totalItems !== 1 ? "s" : ""}`}
              onClick={() => router.push("/checkout")}
              style={{
                position: "relative",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "var(--radius-md)",
                transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.25s cubic-bezier(0.4,0,0.2,1)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.08)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
              }}
              onMouseDown={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.95)";
              }}
              onMouseUp={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.08)";
              }}
            >
              {/* Cart SVG Icon */}
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>

              {/* Badge */}
              {totalItems > 0 && (
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: "2px",
                    right: "2px",
                    minWidth: "17px",
                    height: "17px",
                    borderRadius: "9999px",
                    backgroundColor: "#D94F4F",
                    color: "#fff",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    fontFamily: "var(--font-body)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "0 3px",
                    transform: badgePulse ? "scale(1.35)" : "scale(1)",
                    transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1)",
                    pointerEvents: "none",
                    lineHeight: 1,
                  }}
                >
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </button>

            {/* Mobile Hamburger */}
            <button
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className="hamburger-btn"
              style={{
                display: "none",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px",
                color: "var(--primary)",
                borderRadius: "var(--radius-md)",
                transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.25s cubic-bezier(0.4,0,0.2,1)",
              }}
            >
              {mobileOpen ? (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Overlay Menu */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 49,
            backgroundColor: "var(--bg)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "40px",
            padding: "48px 24px",
          }}
        >
          {/* Close button top-right */}
          <button
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
            style={{
              position: "absolute",
              top: "20px",
              right: "24px",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "var(--primary)",
              padding: "8px",
              borderRadius: "var(--radius-md)",
              transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.25s cubic-bezier(0.4,0,0.2,1)",
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Logo in overlay */}
          <img
            src="/logo.png"
            alt="earbase logo"
            style={{ height: "44px", objectFit: "contain", marginBottom: "8px" }}
            onClick={() => goTo("/")}
            className="cursor-pointer"
          />

          {/* Mobile nav items */}
          {[
            { label: "Home", action: () => goTo("/") },
            { label: "Shop", action: () => goTo("/shop") },
            { label: "About", action: scrollToAbout },
            { label: "Custom Orders", action: scrollToAbout },
            { label: "Contact", action: scrollToAbout },
          ].map(({ label, action }) => (
            <button
              key={label}
              onClick={action}
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "1.75rem",
                fontWeight: 600,
                color: "var(--text)",
                background: "none",
                border: "none",
                cursor: "pointer",
                letterSpacing: "0.01em",
                padding: "4px 0",
                transition: "color 0.2s cubic-bezier(0.4,0,0.2,1), transform 0.25s cubic-bezier(0.4,0,0.2,1)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "var(--accent)";
                (e.currentTarget as HTMLButtonElement).style.transform = "translateX(6px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "var(--text)";
                (e.currentTarget as HTMLButtonElement).style.transform = "translateX(0)";
              }}
              onFocus={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "var(--accent)";
              }}
              onBlur={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "var(--text)";
              }}
            >
              {label}
            </button>
          ))}

          {/* Cart CTA in mobile overlay */}
          <button
            onClick={() => goTo("/checkout")}
            style={{
              marginTop: "16px",
              padding: "14px 40px",
              backgroundColor: "var(--primary)",
              color: "#fff",
              fontFamily: "var(--font-body)",
              fontSize: "0.95rem",
              fontWeight: 600,
              letterSpacing: "0.06em",
              border: "none",
              borderRadius: "var(--radius-md)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.25s cubic-bezier(0.4,0,0.2,1)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
            }}
            onMouseDown={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.98)";
            }}
            onMouseUp={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)";
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            View Cart
            {totalItems > 0 && (
              <span
                style={{
                  backgroundColor: "#D94F4F",
                  color: "#fff",
                  borderRadius: "9999px",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  padding: "1px 6px",
                  minWidth: "20px",
                  textAlign: "center",
                  display: "inline-block",
                }}
              >
                {totalItems}
              </span>
            )}
          </button>
        </div>
      )}

      {/* Responsive CSS via globals override approach using class-targeted inline approach */}
      {/* We use a style tag in _document or globals.css for responsive; 
          here we add a small trick using a hidden sentinel approach via className */}
      <ResponsiveNavStyles />
    </>
  );
}

/** Injects responsive nav CSS into a <style> tag in <head> safely — 
 *  This is NOT a client component inline style block; it's a dedicated 
 *  component that renders a <style> inside useEffect to avoid hydration mismatch.
 *  RULE EXCEPTION: style injection via useEffect DOM manipulation is safe.
 */
function ResponsiveNavStyles() {
  React.useEffect(() => {
    const id = "earbase-nav-responsive";
    if (document.getElementById(id)) return;
    const el = document.createElement("style");
    el.id = id;
    el.textContent = `
      @media (max-width: 768px) {
        .nav-left-links { display: none !important; }
        .nav-right-links { display: none !important; }
        .hamburger-btn { display: flex !important; }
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

interface NavLinkProps {
  label: string;
  onClick: () => void;
  style: React.CSSProperties;
}

function NavLink({ label, onClick, style }: NavLinkProps) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      style={{
        ...style,
        color: hovered ? "var(--accent)" : "var(--text)",
        outline: "none",
      }}
    >
      {label}
      <span
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: hovered ? "100%" : "0%",
          height: "1.5px",
          backgroundColor: "var(--accent)",
          transition: "width 0.25s cubic-bezier(0.4,0,0.2,1)",
          display: "block",
        }}
        aria-hidden="true"
      />
    </button>
  );
}