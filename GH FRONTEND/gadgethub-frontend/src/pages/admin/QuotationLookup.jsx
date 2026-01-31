import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../utils/axiosInstance"; 

export default function QuotationLookup() {
  const [orderId, setOrderId] = useState("");
  const [search, setSearch] = useState("");
  const [orders, setOrders] = useState([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const navigate = useNavigate();

  // CHANGE THIS if your backend endpoint differs
  const ORDERS_ENDPOINT = "/admin/orders"; // e.g. "/admin/orders" or "/api/admin/orders"

  const loadOrders = async () => {
    setBusy(true);
    setErr("");
    try {
      const res = await api.get(ORDERS_ENDPOINT);
      const data = res.data;
      setOrders(Array.isArray(data) ? data : []);
    } catch (e) {
      const msg = e?.response?.data?.message || e?.response?.data || e?.message || "Failed to load orders";
      setErr(String(msg));
      setOrders([]);
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    loadOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = (idValue) => {
    const id = Number(idValue);
    if (!id || id <= 0) return alert("Please enter a valid Order ID");
    navigate(`/admin/orders/${id}/quotations`);
  };

  const filteredOrders = useMemo(() => {
    const t = search.trim().toLowerCase();
    if (!t) return orders;

    return orders.filter((o) => {
      const hay =
        `${o.id} ${o.customerName || ""} ${o.customerEmail || ""} ${o.status || ""} ${o.createdAt || ""}`.toLowerCase();
      return hay.includes(t);
    });
  }, [orders, search]);

  const StatusPill = ({ status }) => {
    const s = String(status || "Unknown");
    const bg =
      s === "QuotationRequested" ? "rgba(13,110,253,0.12)" :
      s === "QuotationReceived" ? "rgba(124,58,237,0.12)" :
      s === "OrderPlaced" ? "rgba(34,197,94,0.12)" :
      s === "ConfirmedByDistributor" ? "rgba(34,197,94,0.12)" :
      "rgba(148,163,184,0.18)";

    const border =
      s === "QuotationRequested" ? "rgba(13,110,253,0.25)" :
      s === "QuotationReceived" ? "rgba(124,58,237,0.25)" :
      s === "OrderPlaced" ? "rgba(34,197,94,0.25)" :
      s === "ConfirmedByDistributor" ? "rgba(34,197,94,0.25)" :
      "rgba(15,23,42,0.10)";

    const color =
      s === "QuotationRequested" ? "#0d6efd" :
      s === "QuotationReceived" ? "#7c3aed" :
      s === "OrderPlaced" ? "#16a34a" :
      s === "ConfirmedByDistributor" ? "#16a34a" :
      "#334155";

    return (
      <span
        style={{
          padding: "6px 10px",
          borderRadius: 999,
          fontWeight: 900,
          fontSize: 12,
          background: bg,
          border: `1px solid ${border}`,
          color,
          whiteSpace: "nowrap",
        }}
      >
        {s}
      </span>
    );
  };

  return (
    <div className="container" style={{ padding: "18px 0" }}>
      <div className="card glass" style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="space" style={{ alignItems: "flex-start", gap: 12 }}>
          <div>
            <h2 className="h1" style={{ marginBottom: 6 }}>
              Open Order Quotations
            </h2>
         
          </div>

          <button className="btn outline" onClick={loadOrders} disabled={busy}>
            {busy ? "Refreshing..." : "Refresh Orders"}
          </button>
        </div>

        {/* Quick open by ID */}
        <div
          style={{
            marginTop: 14,
            borderRadius: 16,
            border: "1px solid rgba(15,23,42,0.08)",
            background: "rgba(255,255,255,0.80)",
            padding: 14,
          }}
        >
          <div className="row" style={{ alignItems: "end" }}>
            <div style={{ flex: 1, minWidth: 220 }}>
              <label>Enter Order ID</label>
              <input
                className="input"
                placeholder="e.g. 8"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && go(orderId)}
              />
            </div>

            <button className="btn" onClick={() => go(orderId)} disabled={!orderId}>
              Open Quotations
            </button>

            <div style={{ flex: 1, minWidth: 260 }}>
              <label>Search Orders</label>
              <input
                className="input"
                placeholder="Search by id, customer, status..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {err && (
            <div style={{ marginTop: 10, color: "#b91c1c", fontWeight: 900 }}>
              {err}
            </div>
          )}
        </div>

        {/* Orders table */}
        <div style={{ marginTop: 14 }}>
          <div className="space" style={{ marginBottom: 10 }}>
            <div style={{ fontWeight: 1000, color: "#0f172a" }}>
              All Orders ({filteredOrders.length})
            </div>
      
          </div>

          <div style={{ overflowX: "auto" }}>
            <table className="table" style={{ minWidth: 900 }}>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Email</th>
                  <th>Created</th>
                  <th>Status</th>
                  <th style={{ width: 170 }}>Action</th>
                </tr>
              </thead>

              <tbody>
                {busy ? (
                  <tr>
                    <td colSpan={6} className="muted">
                      Loading orders...
                    </td>
                  </tr>
                ) : filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="muted">
                      No orders found.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((o) => (
                    <tr key={o.id}>
                      <td style={{ fontWeight: 1000 }}>{o.id}</td>
                      <td>{o.customerName}</td>
                      <td>{o.customerEmail}</td>
                      <td className="muted">
                        {o.createdAt ? String(o.createdAt).slice(0, 10) : "-"}
                      </td>
                      <td>
                        <StatusPill status={o.status} />
                      </td>
                      <td>
                        <button className="btn small" onClick={() => go(o.id)}>
                          Open
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
