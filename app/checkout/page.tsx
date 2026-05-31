"use client";
export const dynamic = 'force-dynamic';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function CheckoutPage() {
  const router = useRouter();
  const { items = [], clearCart } = useCart() ?? {};

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 99;
  const total = subtotal + shipping;

  // Form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pin, setPin] = useState("");

  // Errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Payment state
  const [payData, setPayData] = useState<any>(null);
  const [paying, setPaying] = useState(false);
  const [paid, setPaid] = useState(false);
  const [upiTxnId, setUpiTxnId] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [paymentLaunched, setPaymentLaunched] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(/Android|iPhone|iPad/i.test(navigator.userAgent));
  }, []);

  function validate() {
    const e: Record<string, string> = {};
    if (!fullName.trim()) e.fullName = "Full name is required";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Valid email is required";
    if (!phone.trim() || !/^\d{10}$/.test(phone)) e.phone = "Enter a valid 10-digit phone number";
    if (!address.trim()) e.address = "Address is required";
    if (!city.trim()) e.city = "City is required";
    if (!state.trim()) e.state = "State is required";
    if (!pin.trim() || !/^\d{6}$/.test(pin)) e.pin = "Enter a valid 6-digit PIN code";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function payNow(data: any) {
    if (typeof (window as any).PaymentRequest !== "undefined") {
      try {
        const req = new (window as any).PaymentRequest(
          [{ supportedMethods: "https://tez.google.com/pay", data: { pa: data.upiId, tr: data.orderId, am: String(data.amount), cu: "INR" } }],
          { total: { label: "Total", amount: { currency: "INR", value: String(data.amount) } } }
        );
        const canPay = await req.canMakePayment();
        if (canPay) {
          const response = await req.show();
          await response.complete("success");
          setPaymentLaunched(true);
          return;
        }
      } catch (_e) {}
    }
    window.location.href = `upi://pay?pa=${encodeURIComponent(data.upiId)}&am=${data.amount}&cu=INR`;
    setTimeout(() => setPaymentLaunched(true), 4000);
  }

  async function handleSubmit() {
    if (!validate()) return;
    setPaying(true);
    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: total,
          customerName: fullName,
          customerPhone: phone,
          customerAddress: `${address} ${city} ${state} ${pin}`,
          items: JSON.stringify(items.map((i) => ({ name: i.name, qty: i.quantity, price: i.price }))),
        }),
      });
      const data = await res.json();
      setPayData(data);
    } catch {
      setPaying(false);
    }
  }

  async function handleConfirm() {
    if (!payData) return;
    setConfirming(true);
    try {
      await fetch("/api/upi-confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: payData.orderId,
          customerName: fullName,
          customerPhone: phone,
          customerAddress: `${address} ${city} ${state} ${pin}`,
          items: JSON.stringify(items.map((i) => ({ name: i.name, qty: i.quantity, price: i.price }))),
          brandName: "earbase",
          amount: payData.amount,
          upiTxnId,
        }),
      });
      setPaid(true);
      clearCart && clearCart();
    } catch {
      setConfirming(false);
    }
  }

  const inputStyle = (field: string): React.CSSProperties => ({
    width: "100%",
    padding: "14px 16px",
    borderRadius: "var(--radius-md)",
    border: errors[field] ? "1.5px solid #c0392b" : "1.5px solid #E0E0E0",
    background: "var(--surface)",
    color: "var(--text)",
    fontFamily: "var(--font-body)",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s ease",
  });

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "12px",
    fontWeight: 600,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "var(--muted)",
    marginBottom: "8px",
    fontFamily: "var(--font-body)",
  };

  if (items.length === 0 && !paid) {
    return (
      <>
        <Navbar />
        <main style={{ background: "var(--bg)", minHeight: "80vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "80px 24px", fontFamily: "var(--font-body)" }}>
          <div style={{ textAlign: "center", maxWidth: "400px" }}>
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" style={{ marginBottom: "24px", opacity: 0.3 }}>
              <circle cx="32" cy="32" r="30" stroke="var(--text)" strokeWidth="2" />
              <path d="M20 32h24M32 20v24" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "2rem", fontWeight: 700, color: "var(--text)", marginBottom: "12px", letterSpacing: "-0.02em" }}>Your cart is empty</h1>
            <p style={{ color: "var(--muted)", lineHeight: 1.7, marginBottom: "32px" }}>Add some earphones to your cart before checking out.</p>
            <button
              onClick={() => router.push("/shop")}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
              onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
              onMouseUp={e => (e.currentTarget.style.transform = "scale(1.02)")}
              style={{ padding: "14px 36px", borderRadius: "var(--radius-md)", border: "none", cursor: "pointer", background: "var(--accent)", color: "#fff", fontWeight: 700, fontSize: "14px", letterSpacing: "0.06em", textTransform: "uppercase", fontFamily: "var(--font-body)", transition: "transform 0.15s ease" }}
            >
              Start Shopping
            </button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main style={{ background: "var(--bg)", minHeight: "100vh", fontFamily: "var(--font-body)", padding: "0 0 80px" }}>
        {/* Page header */}
        <div style={{ background: "var(--surface)", borderBottom: "1px solid #E8E8E8", padding: "32px 0" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 32px" }}>
            <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "8px", fontFamily: "var(--font-body)" }}>Secure Checkout</p>
            <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "var(--text)", letterSpacing: "-0.02em", lineHeight: 1.1, margin: 0 }}>
              Complete Your Order
            </h1>
          </div>
        </div>

        {/* Progress steps */}
        <div style={{ background: "var(--surface)", borderBottom: "1px solid #E8E8E8", padding: "16px 0" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 32px", display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            {["Cart", "Delivery", "Payment", "Confirmed"].map((step, i) => (
              <div key={step} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: i < 3 ? "var(--accent)" : "#E8E8E8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: 700, color: i < 3 ? "#fff" : "var(--muted)", flexShrink: 0 }}>{i + 1}</div>
                  <span style={{ fontSize: "13px", fontWeight: i === 1 || i === 2 ? 700 : 400, color: i < 3 ? "var(--text)" : "var(--muted)" }}>{step}</span>
                </div>
                {i < 3 && <div style={{ width: "32px", height: "1px", background: "#E0E0E0" }} />}
              </div>
            ))}
          </div>
        </div>

        {/* Main grid */}
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 32px 0", display: "grid", gridTemplateColumns: "minmax(0,1.4fr) minmax(0,1fr)", gap: "48px", alignItems: "start" }}>

          {/* LEFT — FORM */}
          <div>
            {/* Contact details */}
            <section style={{ background: "var(--surface)", borderRadius: "var(--radius-lg)", border: "1px solid #E8E8E8", padding: "36px", marginBottom: "24px" }}>
              <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.4rem", fontWeight: 700, color: "var(--text)", letterSpacing: "-0.02em", marginBottom: "28px", paddingBottom: "16px", borderBottom: "1px solid #F0F0F0" }}>Contact Details</h2>
              <div style={{ display: "grid", gap: "20px" }}>
                <div>
                  <label style={labelStyle}>Full Name</label>
                  <input
                    type="text"
                    placeholder="Arjun Sharma"
                    value={fullName}
                    onChange={e => { setFullName(e.target.value); if (errors.fullName) setErrors(prev => ({ ...prev, fullName: "" })); }}
                    style={inputStyle("fullName")}
                    onFocus={e => { e.currentTarget.style.borderColor = "var(--accent)"; }}
                    onBlur={e => { e.currentTarget.style.borderColor = errors.fullName ? "#c0392b" : "#E0E0E0"; }}
                  />
                  {errors.fullName && <p style={{ fontSize: "12px", color: "#c0392b", marginTop: "6px" }}>{errors.fullName}</p>}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <div>
                    <label style={labelStyle}>Email</label>
                    <input
                      type="email"
                      placeholder="arjun@email.com"
                      value={email}
                      onChange={e => { setEmail(e.target.value); if (errors.email) setErrors(prev => ({ ...prev, email: "" })); }}
                      style={inputStyle("email")}
                      onFocus={e => { e.currentTarget.style.borderColor = "var(--accent)"; }}
                      onBlur={e => { e.currentTarget.style.borderColor = errors.email ? "#c0392b" : "#E0E0E0"; }}
                    />
                    {errors.email && <p style={{ fontSize: "12px", color: "#c0392b", marginTop: "6px" }}>{errors.email}</p>}
                  </div>
                  <div>
                    <label style={labelStyle}>Phone</label>
                    <input
                      type="tel"
                      placeholder="9876543210"
                      value={phone}
                      onChange={e => { setPhone(e.target.value.replace(/\D/g, "").slice(0, 10)); if (errors.phone) setErrors(prev => ({ ...prev, phone: "" })); }}
                      style={inputStyle("phone")}
                      onFocus={e => { e.currentTarget.style.borderColor = "var(--accent)"; }}
                      onBlur={e => { e.currentTarget.style.borderColor = errors.phone ? "#c0392b" : "#E0E0E0"; }}
                    />
                    {errors.phone && <p style={{ fontSize: "12px", color: "#c0392b", marginTop: "6px" }}>{errors.phone}</p>}
                  </div>
                </div>
              </div>
            </section>

            {/* Delivery address */}
            <section style={{ background: "var(--surface)", borderRadius: "var(--radius-lg)", border: "1px solid #E8E8E8", padding: "36px", marginBottom: "24px" }}>
              <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.4rem", fontWeight: 700, color: "var(--text)", letterSpacing: "-0.02em", marginBottom: "28px", paddingBottom: "16px", borderBottom: "1px solid #F0F0F0" }}>Delivery Address</h2>
              <div style={{ display: "grid", gap: "20px" }}>
                <div>
                  <label style={labelStyle}>Street Address</label>
                  <input
                    type="text"
                    placeholder="Flat 4B, Oberoi Towers, MG Road"
                    value={address}
                    onChange={e => { setAddress(e.target.value); if (errors.address) setErrors(prev => ({ ...prev, address: "" })); }}
                    style={inputStyle("address")}
                    onFocus={e => { e.currentTarget.style.borderColor = "var(--accent)"; }}
                    onBlur={e => { e.currentTarget.style.borderColor = errors.address ? "#c0392b" : "#E0E0E0"; }}
                  />
                  {errors.address && <p style={{ fontSize: "12px", color: "#c0392b", marginTop: "6px" }}>{errors.address}</p>}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <div>
                    <label style={labelStyle}>City</label>
                    <input
                      type="text"
                      placeholder="Mumbai"
                      value={city}
                      onChange={e => { setCity(e.target.value); if (errors.city) setErrors(prev => ({ ...prev, city: "" })); }}
                      style={inputStyle("city")}
                      onFocus={e => { e.currentTarget.style.borderColor = "var(--accent)"; }}
                      onBlur={e => { e.currentTarget.style.borderColor = errors.city ? "#c0392b" : "#E0E0E0"; }}
                    />
                    {errors.city && <p style={{ fontSize: "12px", color: "#c0392b", marginTop: "6px" }}>{errors.city}</p>}
                  </div>
                  <div>
                    <label style={labelStyle}>State</label>
                    <input
                      type="text"
                      placeholder="Maharashtra"
                      value={state}
                      onChange={e => { setState(e.target.value); if (errors.state) setErrors(prev => ({ ...prev, state: "" })); }}
                      style={inputStyle("state")}
                      onFocus={e => { e.currentTarget.style.borderColor = "var(--accent)"; }}
                      onBlur={e => { e.currentTarget.style.borderColor = errors.state ? "#c0392b" : "#E0E0E0"; }}
                    />
                    {errors.state && <p style={{ fontSize: "12px", color: "#c0392b", marginTop: "6px" }}>{errors.state}</p>}
                  </div>
                </div>
                <div style={{ maxWidth: "200px" }}>
                  <label style={labelStyle}>PIN Code</label>
                  <input
                    type="text"
                    placeholder="400001"
                    value={pin}
                    onChange={e => { setPin(e.target.value.replace(/\D/g, "").slice(0, 6)); if (errors.pin) setErrors(prev => ({ ...prev, pin: "" })); }}
                    style={inputStyle("pin")}
                    onFocus={e => { e.currentTarget.style.borderColor = "var(--accent)"; }}
                    onBlur={e => { e.currentTarget.style.borderColor = errors.pin ? "#c0392b" : "#E0E0E0"; }}
                  />
                  {errors.pin && <p style={{ fontSize: "12px", color: "#c0392b", marginTop: "6px" }}>{errors.pin}</p>}
                </div>
              </div>
            </section>

            {/* Payment method badge */}
            <section style={{ background: "var(--surface)", borderRadius: "var(--radius-lg)", border: "1px solid #E8E8E8", padding: "28px 36px" }}>
              <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.4rem", fontWeight: 700, color: "var(--text)", letterSpacing: "-0.02em", marginBottom: "20px", paddingBottom: "16px", borderBottom: "1px solid #F0F0F0" }}>Payment</h2>
              <div style={{ display: "flex", alignItems: "center", gap: "16px", padding: "16px 20px", borderRadius: "var(--radius-md)", border: "1.5px solid var(--accent)", background: "#FDF9F1" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "var(--radius-md)", background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <line x1="2" y1="10" x2="22" y2="10" />
                  </svg>
                </div>
                <div>
                  <p style={{ fontWeight: 700, color: "var(--text)", fontSize: "14px", marginBottom: "2px" }}>UPI Payment</p>
                  <p style={{ fontSize: "12px", color: "var(--muted)" }}>Google Pay · PhonePe · Paytm · Any UPI app</p>
                </div>
                <div style={{ marginLeft: "auto" }}>
                  <div style={{ width: "16px", height: "16px", borderRadius: "50%", border: "2px solid var(--accent)", background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#fff" }} />
                  </div>
                </div>
              </div>
              <p style={{ fontSize: "12px", color: "var(--muted)", marginTop: "12px", lineHeight: 1.6 }}>
                Secure UPI payment. Your transaction is protected with bank-grade encryption.
              </p>
            </section>
          </div>

          {/* RIGHT — ORDER SUMMARY */}
          <div style={{ position: "sticky", top: "24px" }}>
            <div style={{ background: "var(--surface)", borderRadius: "var(--radius-lg)", border: "1px solid #E8E8E8", overflow: "hidden" }}>
              <div style={{ padding: "28px 28px 20px", borderBottom: "1px solid #F0F0F0" }}>
                <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.25rem", fontWeight: 700, color: "var(--text)", letterSpacing: "-0.02em", margin: 0 }}>
                  Order Summary
                </h2>
                <p style={{ fontSize: "13px", color: "var(--muted)", marginTop: "4px" }}>{items.length} item{items.length !== 1 ? "s" : ""}</p>
              </div>

              {/* Items */}
              <div style={{ padding: "20px 28px", borderBottom: "1px solid #F0F0F0", display: "flex", flexDirection: "column", gap: "16px" }}>
                {items.map((item) => (
                  <div key={item.id} style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                    <div style={{ width: "64px", height: "64px", borderRadius: "var(--radius-sm)", overflow: "hidden", background: "var(--bg)", flexShrink: 0, border: "1px solid #F0F0F0" }}>
                      <img
                        src={item.image || "/product-1.jpg"}
                        alt={item.name}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: "13px", fontWeight: 600, color: "var(--text)", lineHeight: 1.4, marginBottom: "4px" }}>{item.name}</p>
                      <p style={{ fontSize: "12px", color: "var(--muted)" }}>Qty: {item.quantity}</p>
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <p style={{ fontSize: "14px", fontWeight: 700, color: "var(--text)" }}>
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div style={{ padding: "20px 28px", borderBottom: "1px solid #F0F0F0", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "14px", color: "var(--muted)" }}>Subtotal</span>
                  <span style={{ fontSize: "14px", color: "var(--text)", fontWeight: 500 }}>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "14px", color: "var(--muted)" }}>Shipping</span>
                  <span style={{ fontSize: "14px", fontWeight: 600, color: shipping === 0 ? "#2d7a4f" : "var(--text)" }}>
                    {shipping === 0 ? "FREE" : `₹${shipping}`}
                  </span>
                </div>
                {shipping === 0 && (
                  <div style={{ fontSize: "12px", color: "#2d7a4f", background: "#edf7f1", padding: "8px 12px", borderRadius: "6px" }}>
                    🎉 You qualify for free shipping!
                  </div>
                )}
              </div>

              {/* Total */}
              <div style={{ padding: "20px 28px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: "var(--font-heading)", fontSize: "1.1rem", fontWeight: 700, color: "var(--text)" }}>Total</span>
                <span style={{ fontFamily: "var(--font-heading)", fontSize: "1.4rem", fontWeight: 700, color: "var(--accent)" }}>
                  ₹{total.toLocaleString("en-IN")}
                </span>
              </div>

              {/* CTA */}
              <div style={{ padding: "20px 28px 28px" }}>
                <button
                  onClick={handleSubmit}
                  disabled={paying}
                  onMouseEnter={e => { if (!paying) e.currentTarget.style.transform = "scale(1.02)"; }}
                  onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                  onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
                  onMouseUp={e => { if (!paying) e.currentTarget.style.transform = "scale(1.02)"; }}
                  style={{ width: "100%", padding: "16px", borderRadius: "var(--radius-md)", border: "none", cursor: paying ? "not-allowed" : "pointer", background: paying ? "#C4A35A" : "var(--accent)", color: "#fff", fontWeight: 700, fontSize: "14px", letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "var(--font-body)", transition: "transform 0.15s ease", opacity: paying ? 0.7 : 1 }}
                >
                  {paying ? "Processing…" : `Pay via UPI — ₹${total.toLocaleString("en-IN")}`}
                </button>

                {/* Trust badges */}
                <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "16px", flexWrap: "wrap" }}>
                  {[
                    { icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z", label: "Secure" },
                    { icon: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2", label: "Authentic" },
                    { icon: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.57 3.35 2 2 0 0 1 3.54 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91", label: "Support" },
                  ].map(t => (
                    <div key={t.label} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "var(--muted)" }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d={t.icon} />
                      </svg>
                      {t.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Free returns note */}
            <div style={{ marginTop: "16px", padding: "16px 20px", background: "var(--surface)", borderRadius: "var(--radius-md)", border: "1px solid #E8E8E8", display: "flex", alignItems: "center", gap: "12px" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="1 4 1 10 7 10" />
                <path d="M3.51 15a9 9 0 1 0 .49-3.51" />
              </svg>
              <p style={{ fontSize: "13px", color: "var(--muted)", lineHeight: 1.5 }}>
                <strong style={{ color: "var(--text)", fontWeight: 600 }}>Free 30-day returns</strong> · 2-year warranty on all products
              </p>
            </div>
          </div>
        </div>

        {/* PAYMENT OVERLAY */}
        {payData && !paid && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(26,26,26,0.7)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
            <div style={{ background: "var(--surface)", borderRadius: "20px", padding: "32px", width: "100%", maxWidth: "420px", boxSizing: "border-box", border: "1px solid #E8E8E8" }}>

              {/* Header */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "28px" }}>
                <img src="/logo.png" alt="earbase logo" style={{ height: "32px", objectFit: "contain" }} />
                <button
                  onClick={() => { setPayData(null); setPaying(false); setPaymentLaunched(false); }}
                  style={{ background: "none", border: "1px solid #E0E0E0", borderRadius: "50%", width: "36px", height: "36px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text)" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                </button>
              </div>

              {/* Amount */}
              <div style={{ textAlign: "center", marginBottom: "28px" }}>
                <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)", marginBottom: "8px" }}>Amount to Pay</p>
                <p style={{ fontFamily: "var(--font-heading)", fontSize: "3rem", fontWeight: 700, color: "var(--accent)", lineHeight: 1 }}>₹{payData.amount?.toLocaleString("en-IN")}</p>
              </div>

              {/* Mobile or Desktop */}
              {isMobile ? (
                <div style={{ marginBottom: "24px" }}>
                  {!paymentLaunched ? (
                    <>
                      <button
                        onClick={() => payNow(payData)}
                        onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
                        onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                        onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
                        onMouseUp={e => (e.currentTarget.style.transform = "scale(1.02)")}
                        style={{ width: "100%", padding: "16px", borderRadius: "var(--radius-md)", border: "none", background: "var(--accent)", color: "#fff", fontWeight: 700, fontSize: "16px", cursor: "pointer", fontFamily: "var(--font-body)", transition: "transform 0.15s ease", marginBottom: "10px" }}
                      >
                        Pay ₹{payData.amount?.toLocaleString("en-IN")} Now
                      </button>
                      <p style={{ textAlign: "center", fontSize: "12px", color: "var(--muted)" }}>Opens Google Pay · PhonePe · Paytm</p>
                    </>
                  ) : (
                    <div style={{ padding: "16px", background: "#edf7f1", borderRadius: "var(--radius-md)", textAlign: "center" }}>
                      <p style={{ fontSize: "14px", color: "#2d7a4f", fontWeight: 600 }}>Payment app opened — confirm below once paid</p>
                    </div>
                  )}
                </div>
              ) : (
                <div style={{ marginBottom: "24px", textAlign: "center" }}>
                  <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)", marginBottom: "16px" }}>Scan with any UPI app</p>
                  {payData.qrBase64 ? (
                    <div style={{ display: "inline-block", padding: "12px", background: "#fff", borderRadius: "12px", border: "1px solid #E8E8E8" }}>
                      <img src={`data:image/png;base64,${payData.qrBase64}`} width={200} height={200} alt="UPI QR Code" style={{ display: "block" }} />
                    </div>
                  ) : (
                    <div style={{ width: "200px", height: "200px", margin: "0 auto", background: "#F0F0F0", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", color: "var(--muted)" }}>QR Loading…</div>
                  )}
                  <div style={{ display: "flex", justifyContent: "center", gap: "16px", marginTop: "14px" }}>
                    {["GPay", "PhonePe", "Paytm"].map(app => (
                      <span key={app} style={{ fontSize: "12px", color: "var(--muted)", fontWeight: 500 }}>{app}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* Divider */}
              <div style={{ height: "1px", background: "#F0F0F0", marginBottom: "24px" }} />

              {/* Confirm section */}
              <div>
                <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)", marginBottom: "10px" }}>Confirm Payment</p>
                <input
                  type="text"
                  placeholder="UPI Transaction ID (optional)"
                  value={upiTxnId}
                  onChange={e => setUpiTxnId(e.target.value)}
                  style={{ width: "100%", padding: "12px 14px", borderRadius: "var(--radius-md)", border: "1.5px solid #E0E0E0", background: "var(--bg)", color: "var(--text)", fontFamily: "var(--font-body)", fontSize: "14px", outline: "none", marginBottom: "12px", boxSizing: "border-box" }}
                  onFocus={e => { e.currentTarget.style.borderColor = "var(--accent)"; }}
                  onBlur={e => { e.currentTarget.style.borderColor = "#E0E0E0"; }}
                />
                <button
                  onClick={handleConfirm}
                  disabled={confirming}
                  onMouseEnter={e => { if (!confirming) e.currentTarget.style.transform = "scale(1.02)"; }}
                  onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                  onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
                  onMouseUp={e => { if (!confirming) e.currentTarget.style.transform = "scale(1.02)"; }}
                  style={{ width: "100%", padding: "15px", borderRadius: "var(--radius-md)", border: "none", background: confirming ? "#C4A35A" : "var(--primary)", color: "#fff", fontWeight: 700, fontSize: "14px", letterSpacing: "0.06em", textTransform: "uppercase", fontFamily: "var(--font-body)", cursor: confirming ? "not-allowed" : "pointer", transition: "transform 0.15s ease", opacity: confirming ? 0.7 : 1 }}
                >
                  {confirming ? "Confirming…" : "I've Paid — Confirm Order"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SUCCESS OVERLAY */}
        {paid && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(26,26,26,0.8)", zIndex: 1001, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
            <div style={{ background: "var(--surface)", borderRadius: "20px", padding: "48px 36px", width: "100%", maxWidth: "420px", textAlign: "center", boxSizing: "border-box" }}>
              <div style={{ width: "72px", height: "72px", borderRadius: "50%", background: "#edf7f1", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#2d7a4f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "2rem", fontWeight: 700, color: "var(--text)", letterSpacing: "-0.02em", marginBottom: "12px" }}>Order Confirmed!</h2>
              {payData?.orderId && (
                <p style={{ fontSize: "13px", color: "var(--muted)", marginBottom: "8px", fontWeight: 500 }}>
                  Order #{payData.orderId.slice(-8).toUpperCase()}
                </p>
              )}
              <p style={{ fontSize: "15px", color: "var(--muted)", lineHeight: 1.7, marginBottom: "32px" }}>
                Thank you, {fullName.split(" ")[0]}! We'll ship your order soon and send tracking details to {email}.
              </p>
              <div style={{ padding: "16px", background: "var(--bg)", borderRadius: "var(--radius-md)", marginBottom: "28px" }}>
                <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)", marginBottom: "4px" }}>Delivering to</p>
                <p style={{ fontSize: "14px", color: "var(--text)", lineHeight: 1.6 }}>{address}, {city}, {state} — {pin}</p>
              </div>
              <button
                onClick={() => router.push("/")}
                onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={e => (e.currentTarget.style.transform = "scale(1.02)")}
                style={{ width: "100%", padding: "15px", borderRadius: "var(--radius-md)", border: "none", background: "var(--accent)", color: "#fff", fontWeight: 700, fontSize: "14px", letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "var(--font-body)", cursor: "pointer", transition: "transform 0.15s ease" }}
              >
                Back to Home
              </button>
            </div>
          </div>
        )}
      </main>
      <Footer />

      <style>{`
        @media (max-width: 900px) {
          .checkout-grid { grid-template-columns: 1fr !important; }
          .sticky-summary { position: static !important; }
        }
        @media (max-width: 600px) {
          .form-row-2 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}