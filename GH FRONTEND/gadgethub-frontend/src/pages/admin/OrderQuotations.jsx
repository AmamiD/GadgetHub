import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { confirmQuotation, getOrderDetails, getQuotations } from "../../api/adminOrderService";

export default function OrderQuotations() {
  const { id } = useParams();
  const orderId = Number(id);

  const [order, setOrder] = useState(null);
  const [quotations, setQuotations] = useState([]);
  const [selected, setSelected] = useState({}); // orderItemId -> quotationId
  const [approvalNote, setApprovalNote] = useState("");
  const [busy, setBusy] = useState(false);

  // Search + filter
  const [qSearch, setQSearch] = useState(""); // quotation search text
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(true);

  const load = async () => {
    const od = await getOrderDetails(orderId);
    const qs = await getQuotations(orderId);
    setOrder(od);
    setQuotations(Array.isArray(qs) ? qs : []);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderId]);

  // block confirmations when already confirmed by distributor (or beyond)
  const isLocked = useMemo(() => {
    const s = order?.status || "";
    return s === "ConfirmedByDistributor" || s === "OrderPlaced" || s === "Completed";
  }, [order]);

  // Options per order item (only those quotations that include that product and isAvailable)
  const itemOptions = useMemo(() => {
    if (!order || !Array.isArray(order.items) || !Array.isArray(quotations)) return {};
    const map = {};
    for (const item of order.items) {
      map[item.id] = quotations
        .filter((q) =>
          (q.items || []).some((qi) => qi.productId === item.productId && (showOnlyAvailable ? qi.isAvailable : true))
        )
        .map((q) => {
          const qi = (q.items || []).find((x) => x.productId === item.productId);
          return {
            quotationId: q.id,
            distributorName: q.distributorName || `Distributor #${q.distributorId || ""}`,
            unitPrice: qi?.unitPrice ?? "-",
            qtyAvailable: qi?.quantityAvailable ?? "-",
            isAvailable: qi?.isAvailable ?? false,
            est: q.estimatedDelivery,
            total: q.totalPrice,
          };
        });
    }
    return map;
  }, [order, quotations, showOnlyAvailable]);

  // Filtered quotations list (search bar affects the ALL quotations section)
  const filteredQuotations = useMemo(() => {
    const t = qSearch.trim().toLowerCase();
    if (!t) return quotations;

    return quotations.filter((q) => {
      const base =
        `${q.id} ${q.distributorName || ""} ${q.distributorId || ""} ${q.totalPrice || ""} ${q.estimatedDelivery || ""}`
          .toLowerCase();

      const itemsText = (q.items || [])
        .map((i) => `${i.productId} ${i.unitPrice} ${i.quantityAvailable} ${i.isAvailable}`)
        .join(" ")
        .toLowerCase();

      return base.includes(t) || itemsText.includes(t);
    });
  }, [quotations, qSearch]);

  const confirm = async () => {
    if (!order) return;

    if (isLocked) {
      alert(`This order is locked. Current status: ${order.status}`);
      return;
    }

    const missing = (order.items || []).filter((i) => !selected[i.id]);
    if (missing.length) return alert("Please select a quotation for every item.");

    setBusy(true);
    try {
      const payload = {
        approvalNote,
        items: (order.items || []).map((i) => ({
          itemId: i.id,
          quotationId: selected[i.id],
        })),
      };
      const res = await confirmQuotation(orderId, payload);
      alert(`Confirmed. Status: ${res.status || "OK"}`);
      await load();
    } catch (e) {
      alert(e?.response?.data?.message || e?.response?.data || "Failed to confirm quotation");
    } finally {
      setBusy(false);
    }
  };

  const StatusPill = ({ status }) => {
    const s = String(status || "");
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
        {s || "Unknown"}
      </span>
    );
  };

  return (
    <div className="container" style={{ padding: "18px 0" }}>
      <div className="card glass" style={{ maxWidth: 1150, margin: "0 auto" }}>
        <div className="space" style={{ alignItems: "flex-start", gap: 12 }}>
          <div>
            <h2 className="h1" style={{ marginBottom: 6 }}>
              Order #{orderId} • Quotations
            </h2>

            {!order ? (
              <div className="muted">Loading order...</div>
            ) : (
              <div className="muted" style={{ lineHeight: 1.7 }}>
                Customer: <b>{order.customerName}</b> • {order.customerEmail} • Status:{" "}
                <StatusPill status={order.status} />
                {isLocked && (
                  <div style={{ marginTop: 8, color: "#b91c1c", fontWeight: 900 }}>
                    🔒 This order is locked (Already confirmed/placed). You cannot confirm/place quotations.
                  </div>
                )}
              </div>
            )}
          </div>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button
              className="btn outline"
              onClick={load}
              disabled={busy}
              title="Refresh quotations"
            >
              Refresh
            </button>

            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 12px",
                borderRadius: 14,
                border: "1px solid rgba(15,23,42,0.10)",
                background: "rgba(255,255,255,0.70)",
                fontWeight: 900,
                cursor: "pointer",
                userSelect: "none",
              }}
            >
              <input
                type="checkbox"
                checked={showOnlyAvailable}
                onChange={(e) => setShowOnlyAvailable(e.target.checked)}
              />
              Only available items
            </label>
          </div>
        </div>

        {/* Selection table (confirm per order item) */}
        <div style={{ marginTop: 14 }}>
          <div style={{ fontWeight: 1000, color: "#0f172a", marginBottom: 10 }}>
            Select quotation per item
          </div>

          {!order ? (
            <div className="muted">Loading...</div>
          ) : (
            <>
              <table className="table">
                <thead>
                  <tr>
                    <th>OrderItemId</th>
                    <th>ProductId</th>
                    <th>Qty</th>
                    <th>Select quotation (Distributor)</th>
                  </tr>
                </thead>
                <tbody>
                  {(order.items || []).map((i) => (
                    <tr key={i.id}>
                      <td style={{ fontWeight: 900 }}>{i.id}</td>
                      <td>{i.productId}</td>
                      <td>{i.quantity}</td>
                      <td>
                        <select
                          className="input"
                          value={selected[i.id] || ""}
                          disabled={isLocked}
                          onChange={(e) =>
                            setSelected((p) => ({ ...p, [i.id]: Number(e.target.value) }))
                          }
                        >
                          <option value="">-- choose --</option>
                          {(itemOptions[i.id] || []).map((opt) => (
                            <option key={opt.quotationId} value={opt.quotationId}>
                              {opt.distributorName}
                              {" • "}Unit {opt.unitPrice}
                              {" • "}Avail {opt.qtyAvailable}
                              {" • "}ETA {String(opt.est).slice(0, 10)}
                            </option>
                          ))}
                        </select>

                        {(itemOptions[i.id] || []).length === 0 && (
                          <div className="muted" style={{ marginTop: 6 }}>
                            No matching quotations for this product.
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div style={{ marginTop: 14 }}>
                <label>Approval Note (optional)</label>
                <textarea
                  className="input"
                  rows={3}
                  value={approvalNote}
                  disabled={isLocked}
                  onChange={(e) => setApprovalNote(e.target.value)}
                  placeholder="Any notes about the selection..."
                />
              </div>

              <button
                className="btn"
                style={{ marginTop: 14 }}
                disabled={busy || isLocked}
                onClick={confirm}
                title={isLocked ? `Locked: ${order?.status}` : "Confirm & Place Order"}
              >
                {busy ? "Confirming..." : "Confirm & Place Order"}
              </button>

              <div className="muted" style={{ marginTop: 10 }}>
                If you don’t see quotations, wait for distributors to submit.
              </div>
            </>
          )}
        </div>

        {/* ALL Quotations + Search */}
        <div style={{ marginTop: 22 }}>
          <div className="space" style={{ alignItems: "center" }}>
            <div>
              <div style={{ fontWeight: 1000, color: "#0f172a" }}>All Quotations</div>
              <div className="muted">Search and review all distributor submissions</div>
            </div>

            <input
              className="input"
              style={{ width: 320, maxWidth: "100%" }}
              placeholder="Search by distributor, productId, quotationId..."
              value={qSearch}
              onChange={(e) => setQSearch(e.target.value)}
            />
          </div>

          <div style={{ marginTop: 12, display: "grid", gap: 12 }}>
            {filteredQuotations.length === 0 ? (
              <div className="muted">No quotations found.</div>
            ) : (
              filteredQuotations.map((q) => (
                <div
                  key={q.id}
                  style={{
                    borderRadius: 18,
                    padding: 14,
                    border: "1px solid rgba(15,23,42,0.08)",
                    background: "rgba(255,255,255,0.80)",
                    boxShadow: "0 10px 22px rgba(2,6,23,0.06)",
                  }}
                >
                  <div className="space" style={{ alignItems: "center" }}>
                    <div style={{ fontWeight: 1000, color: "#0f172a" }}>
                      Quotation #{q.id} • {q.distributorName || `Distributor #${q.distributorId || ""}`}
                    </div>

                    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                      <span
                        style={{
                          padding: "6px 10px",
                          borderRadius: 999,
                          fontWeight: 900,
                          fontSize: 12,
                          background: "rgba(13,110,253,0.10)",
                          border: "1px solid rgba(13,110,253,0.20)",
                          color: "#0d6efd",
                        }}
                      >
                        ETA {String(q.estimatedDelivery).slice(0, 10)}
                      </span>

                      {q.totalPrice != null && (
                        <span
                          style={{
                            padding: "6px 10px",
                            borderRadius: 999,
                            fontWeight: 900,
                            fontSize: 12,
                            background: "rgba(124,58,237,0.10)",
                            border: "1px solid rgba(124,58,237,0.20)",
                            color: "#7c3aed",
                          }}
                        >
                          Total {q.totalPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  <div style={{ marginTop: 10, overflowX: "auto" }}>
                    <table className="table" style={{ margin: 0 }}>
                      <thead>
                        <tr>
                          <th>ProductId</th>
                          <th>Unit Price</th>
                          <th>Qty Available</th>
                          <th>Available</th>
                        </tr>
                      </thead>
                      <tbody>
                        {(q.items || []).map((it, idx) => (
                          <tr key={idx}>
                            <td style={{ fontWeight: 900 }}>{it.productId}</td>
                            <td>{it.unitPrice}</td>
                            <td>{it.quantityAvailable}</td>
                            <td>
                              <span
                                style={{
                                  padding: "5px 10px",
                                  borderRadius: 999,
                                  fontWeight: 900,
                                  fontSize: 12,
                                  background: it.isAvailable ? "rgba(34,197,94,0.12)" : "rgba(239,68,68,0.10)",
                                  border: it.isAvailable ? "1px solid rgba(34,197,94,0.22)" : "1px solid rgba(239,68,68,0.22)",
                                  color: it.isAvailable ? "#16a34a" : "#b91c1c",
                                }}
                              >
                                {it.isAvailable ? "YES" : "NO"}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {isLocked && (
                    <div className="muted" style={{ marginTop: 10, color: "#b91c1c", fontWeight: 900 }}>
                      Cannot confirm/place because order is already {order?.status}.
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
