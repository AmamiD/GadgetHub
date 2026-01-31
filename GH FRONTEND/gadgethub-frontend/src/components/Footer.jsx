import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter, FaEnvelope } from "react-icons/fa6";

export default function Footer() {
  const { user } = useAuth();
  const year = new Date().getFullYear();

  return (
    <footer style={{ padding: "28px 12px 18px" }}>
      <div
        style={{
          width: "min(1100px, calc(100% - 24px))",
          margin: "0 auto",
          borderRadius: 18,
          background: "rgba(255,255,255,0.75)",
          backdropFilter: "blur(14px)",
          border: "1px solid rgba(15,23,42,0.08)",
          boxShadow: "0 10px 30px rgba(2, 6, 23, 0.08)",
          overflow: "hidden",
        }}
      >
        {/* Top */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr 1fr 1.2fr",
            gap: 18,
            padding: 18,
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 14,
                  display: "grid",
                  placeItems: "center",
                  background: "linear-gradient(135deg, #0d6efd, #7c3aed)",
                  color: "#fff",
                  fontWeight: 900,
                  boxShadow: "0 10px 20px rgba(13,110,253,0.25)",
                }}
              >
                G
              </div>
              <div>
                <div style={{ fontWeight: 900, fontSize: 16, color: "#0f172a" }}>GadgetHub</div>
                <div style={{ color: "#64748b", fontSize: 13, fontWeight: 700 }}>
                  Smart gadgets • Better deals • Faster delivery
                </div>
              </div>
            </div>

            <div style={{ marginTop: 12, color: "#475569", fontSize: 13, lineHeight: 1.6 }}>
              Your one-stop shop for modern electronics. Track orders, compare quotations, and get items delivered
              faster through our distributor network.
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div style={{ fontWeight: 900, color: "#0f172a", marginBottom: 10 }}>Quick Links</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, fontWeight: 800 }}>
              <Link className="gh-footer-link" to="/">Home</Link>
              <Link className="gh-footer-link" to="/products">Products</Link>
              <Link className="gh-footer-link" to="/about">About Us</Link>
              <Link className="gh-footer-link" to="/contact">Contact Us</Link>
              {user?.role === "Customer" && (
                <Link className="gh-footer-link" to="/orders/track">Track Order</Link>
              )}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontWeight: 900, color: "#0f172a", marginBottom: 10 }}>Contact</div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, color: "#475569", fontWeight: 700 }}>
              <div>📍 Colombo, Sri Lanka</div>
              <div>📞 +94 77 123 4567</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <FaEnvelope /> support@gadgethub.com
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
              <a className="gh-social" href="#" aria-label="Facebook"><FaFacebookF /></a>
              <a className="gh-social" href="#" aria-label="Instagram"><FaInstagram /></a>
              <a className="gh-social" href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
              <a className="gh-social" href="#" aria-label="X"><FaXTwitter /></a>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <div style={{ fontWeight: 900, color: "#0f172a", marginBottom: 10 }}>Newsletter</div>
            <div style={{ color: "#475569", fontSize: 13, fontWeight: 700, lineHeight: 1.6 }}>
              Get updates on new arrivals, discounts, and delivery updates.
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
              <input
                className="gh-footer-input"
                placeholder="Enter your email"
                type="email"
              />
              <button className="gh-footer-btn">Subscribe</button>
            </div>

            <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 10 }}>
             
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            padding: "12px 18px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            borderTop: "1px solid rgba(15,23,42,0.08)",
            background: "rgba(255,255,255,0.60)",
          }}
        >
          <div style={{ color: "#64748b", fontWeight: 700, fontSize: 13 }}>
            © {year} GadgetHub. All rights reserved.
          </div>

          <div style={{ display: "flex", gap: 14, fontWeight: 800, fontSize: 13 }}>
            <Link className="gh-footer-link" to="/privacy">Privacy</Link>
            <Link className="gh-footer-link" to="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
