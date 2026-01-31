import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="container" style={{ padding: "18px 0" }}>
      {/* Hero */}
      <div
        className="card"
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          borderRadius: 18,
          background: "rgba(255,255,255,0.75)",
          backdropFilter: "blur(14px)",
          border: "1px solid rgba(15,23,42,0.08)",
          boxShadow: "0 10px 30px rgba(2, 6, 23, 0.08)",
        }}
      >
        <div className="space" style={{ gap: 16, alignItems: "flex-start" }}>
          <div style={{ flex: 1 }}>
            <h2 className="h1" style={{ fontSize: 24, marginBottom: 8 }}>
              About GadgetHub
            </h2>
            <div className="muted" style={{ lineHeight: 1.7 }}>
              GadgetHub is a modern gadget marketplace that connects customers with trusted distributors.
              We help you compare availability and delivery options, and we keep the full workflow transparent —
              from order placement to final confirmation.
            </div>

            <div style={{ marginTop: 14, display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link className="btn" to="/products">Browse Products</Link>
              <Link className="btn outline" to="/contact">Contact Us</Link>
            </div>
          </div>

          {/* Feature card */}
          <div
            style={{
              width: 340,
              minWidth: 260,
              borderRadius: 16,
              padding: 14,
              border: "1px solid rgba(15,23,42,0.08)",
              background: "rgba(255,255,255,0.85)",
            }}
          >
            <div style={{ fontWeight: 900, fontSize: 14, color: "#0f172a" }}>Why GadgetHub?</div>

            <div style={{ marginTop: 10, display: "grid", gap: 10 }}>
              <div className="about-pill">
                <span className="dot dot-blue" />
                Compare distributor quotations
              </div>
              <div className="about-pill">
                <span className="dot dot-purple" />
                Faster delivery with confirmation flow
              </div>
              <div className="about-pill">
                <span className="dot dot-green" />
                Track your orders in real-time
              </div>
              <div className="about-pill">
                <span className="dot dot-orange" />
                Secure session-based login
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mission / Vision */}
      <div style={{ maxWidth: 1100, margin: "14px auto 0" }} className="row">
        <div className="card glass" style={{ flex: 1, minWidth: 260 }}>
          <div className="cardTitle"> Our Mission</div>
          <div className="muted" style={{ lineHeight: 1.7 }}>
            Make gadget shopping simple and reliable by connecting customers with verified distributors,
            ensuring transparency from quotation requests to final delivery.
          </div>
        </div>

        <div className="card glass" style={{ flex: 1, minWidth: 260 }}>
          <div className="cardTitle"> Our Vision</div>
          <div className="muted" style={{ lineHeight: 1.7 }}>
            Build the most trusted gadget marketplace with a streamlined workflow that benefits customers,
            distributors, and admins — with faster decisions and better service.
          </div>
        </div>

        <div className="card glass" style={{ flex: 1, minWidth: 260 }}>
          <div className="cardTitle"> Trust & Safety</div>
          <div className="muted" style={{ lineHeight: 1.7 }}>
            Role-based access ensures customers only see their own orders, distributors confirm only assigned items,
            and admins manage final selection and placement.
          </div>
        </div>
      </div>

      {/* Stats */}
      <div
        className="card glass"
        style={{ maxWidth: 1100, margin: "14px auto 0", display: "grid", gap: 12 }}
      >
        <div className="space">
          <div>
            <div className="cardTitle">Platform Highlights</div>
            <div className="muted">What you get with GadgetHub</div>
          </div>
        </div>

        <div className="row">
          <div className="statCard">
            <div className="statNum">3+</div>
            <div className="muted">Distributors</div>
          </div>
          <div className="statCard">
            <div className="statNum">100+</div>
            <div className="muted">Products</div>
          </div>
          <div className="statCard">
            <div className="statNum">24/7</div>
            <div className="muted">Order Tracking</div>
          </div>
          <div className="statCard">
            <div className="statNum">Secure</div>
            <div className="muted">Session + Cookies</div>
          </div>
        </div>
      </div>
    </div>
  );
}
