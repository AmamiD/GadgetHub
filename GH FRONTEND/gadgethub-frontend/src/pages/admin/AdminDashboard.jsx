import { Link } from "react-router-dom";
import { FaClipboardList, FaSearch, FaCheckCircle, FaBolt, FaArrowRight } from "react-icons/fa";

export default function AdminDashboard() {
  const cards = [
    {
      title: "Pending Orders",
      desc: "View customer orders that need quotation requests.",
      to: "/admin/pending",
      icon: <FaClipboardList />,
      btn: "Open Pending",
      tone: "blue",
    },
    {
      title: "Open Quotations",
      desc: "Search by Order ID and review distributor quotations.",
      to: "/admin/quotation-lookup",
      icon: <FaSearch />,
      btn: "Find Quotations",
      tone: "purple",
    },
    {
      title: "Confirmed Orders",
      desc: "View orders confirmed and placed to distributors.",
      to: "/admin/confirmed",
      icon: <FaCheckCircle />,
      btn: "View Confirmed",
      tone: "green",
    },
  ];

  return (
    <div className="container" style={{ padding: "18px 0" }}>
      <div className="card glass" style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Header */}
        <div className="space" style={{ alignItems: "flex-start", gap: 12 }}>
          <div>
            <h2 className="h1" style={{ marginBottom: 6 }}>
              Admin Dashboard
            </h2>
          </div>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link className="btn" to="/admin/pending">
              <FaBolt style={{ marginRight: 8 }} />
              Start Workflow
            </Link>
            <Link className="btn outline" to="/admin/quotation-lookup">
              <FaSearch style={{ marginRight: 8 }} />
              Search Order Quotations
            </Link>
          </div>
        </div>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 12,
            marginTop: 14,
          }}
        >
          {cards.map((c) => (
            <div key={c.title} className="dash-card">
              <div className={`dash-icon ${c.tone}`}>{c.icon}</div>
              <div style={{ marginTop: 10 }}>
                <div className="dash-title">{c.title}</div>
                <div className="muted" style={{ marginTop: 6, lineHeight: 1.6 }}>
                  {c.desc}
                </div>
              </div>

              <div style={{ marginTop: 12, display: "flex", gap: 10 }}>
                <Link className="btn small" to={c.to}>
                  {c.btn}
                </Link>
                <Link className="btn outline small" to={c.to}>
                  Details
                </Link>
              </div>
            </div>
          ))}
        </div>  
      </div>
    </div>
  );
}
