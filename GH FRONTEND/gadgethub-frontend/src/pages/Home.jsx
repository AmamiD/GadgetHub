import { Link } from "react-router-dom";
import { FaBolt, FaShieldAlt, FaTruck, FaTags } from "react-icons/fa";

export default function Home() {
  const featured = [
    {
      title: "Smartphones & Accessories",
      desc: "Latest devices, chargers, cases & more",
      img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80",
      tag: "Hot picks",
    },
    {
      title: "Laptops & Workstations",
      desc: "For work, gaming & creativity",
      img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
      tag: "Top deals",
    },
    {
      title: "Audio & Wearables",
      desc: "Headphones, earbuds & smartwatches",
      img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1400&q=80",
      tag: "Trending",
    },
    {
      title: "Smart Home Gadgets",
      desc: "Lights, cameras & automation",
      img: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=80",
      tag: "New",
    },
  ];

  return (
    <div style={{ padding: "18px 0 28px" }}>
      <div className="gh-home-wrap">
        {/* HERO */}
        <section className="gh-hero">
          <div className="gh-hero-left">
            <div className="gh-badge">
              <span className="gh-dot" />
              New-gen gadget marketplace
            </div>

            <h1 className="gh-hero-title">
              <span className="gh-brand">GadgetHub</span> — Shop smarter,
              <br />
              track faster.
            </h1>

            <p className="gh-hero-sub">
              Discover premium gadgets, request distributor quotations, and track your orders from checkout to delivery — all in one place.
            </p>

            <div className="gh-hero-actions">
              <Link to="/products" className="gh-btn-primary">
                Explore Products
              </Link>
             
            </div>

            <div className="gh-mini-stats">
              <div className="gh-stat">
                <div className="gh-stat-num">Fast</div>
                <div className="gh-stat-text">Quotation workflow</div>
              </div>
              <div className="gh-stat">
                <div className="gh-stat-num">Secure</div>
                <div className="gh-stat-text">Role-based access</div>
              </div>
              <div className="gh-stat">
                <div className="gh-stat-num">Easy</div>
                <div className="gh-stat-text">Order tracking</div>
              </div>
            </div>
          </div>

          <div className="gh-hero-right">
            <div className="gh-hero-card">
              <div className="gh-hero-img" />
              <div className="gh-hero-card-content">
                <div className="gh-hero-card-title">Today’s Spotlight</div>
                <div className="gh-muted">
                  New arrivals • Best deals • Verified distributors
                </div>

                <div className="gh-hero-chip-row">
                  <span className="gh-chip"> Quick checkout</span>
                  <span className="gh-chip"> Delivery ETA</span>
                  <span className="gh-chip"> Secure login</span>
                </div>

                <Link to="/products" className="gh-btn-inline">
                  Browse now →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED GRID */}
        <section className="gh-section">
          <div className="gh-section-head">
            <div>
              <h2 className="gh-h2">Featured Categories</h2>
              <div className="gh-muted">Explore what’s trending this week</div>
            </div>
            <Link to="/products" className="gh-btn-ghost small">
              View all →
            </Link>
          </div>

          <div className="gh-grid">
            {featured.map((p, idx) => (
              <div key={idx} className="gh-card">
                <div
                  className="gh-card-img"
                  style={{ backgroundImage: `url(${p.img})` }}
                >
                  <span className="gh-card-tag">{p.tag}</span>
                </div>

                <div className="gh-card-body">
                  <div className="gh-card-title">{p.title}</div>
                  <div className="gh-muted">{p.desc}</div>

                  <div className="gh-card-actions">
                    <Link to="/products" className="gh-btn-primary small">
                      Shop now
                    </Link>
                    <Link to="/products" className="gh-btn-ghost small">
                      See more
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* WHY US */}
        <section className="gh-section">
          <div className="gh-section-head">
            <div>
              <h2 className="gh-h2">Why choose GadgetHub?</h2>
              <div className="gh-muted">A smooth flow from browsing to delivery</div>
            </div>
          </div>

          <div className="gh-why">
            <div className="gh-why-card">
              <div className="gh-why-ic"><FaTags /></div>
              <div className="gh-why-title">Smart pricing</div>
              <div className="gh-muted">Compare distributor quotations and choose the best deal.</div>
            </div>

            <div className="gh-why-card">
              <div className="gh-why-ic"><FaTruck /></div>
              <div className="gh-why-title">Delivery clarity</div>
              <div className="gh-muted">Estimated delivery dates shown once orders are confirmed.</div>
            </div>

            <div className="gh-why-card">
              <div className="gh-why-ic"><FaShieldAlt /></div>
              <div className="gh-why-title">Secure roles</div>
              <div className="gh-muted">Customers see only their orders, distributors only their assigned items.</div>
            </div>

            <div className="gh-why-card">
              <div className="gh-why-ic"><FaBolt /></div>
              <div className="gh-why-title">Fast tracking</div>
              <div className="gh-muted">Track order status quickly from your dashboard.</div>
            </div>
          </div>

          <div className="gh-cta">
            <div>
              <div className="gh-cta-title">Ready to upgrade your setup?</div>
              <div className="gh-muted">Browse popular gadgets and place your order in minutes.</div>
            </div>
            <Link to="/products" className="gh-btn-primary">
              Start shopping
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
