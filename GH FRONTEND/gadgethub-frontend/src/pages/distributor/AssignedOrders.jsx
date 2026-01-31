import { useEffect, useState } from "react";
import { confirmOrder, getAssignedOrders } from "../../api/distributorService";

export default function AssignedOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyOrderId, setBusyOrderId] = useState(null);
  const [etaByOrder, setEtaByOrder] = useState({}); // { [orderId]: "yyyy-mm-dd" }

  const load = async () => {
    setLoading(true);
    try {
      const data = await getAssignedOrders();
      setOrders(Array.isArray(data) ? data : []);
    } catch (e) {
      alert(e?.response?.data?.message || e?.response?.data || "Failed to load assigned orders");
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const doConfirm = async (orderId) => {
    try {
      setBusyOrderId(orderId);

      const date = etaByOrder[orderId];
      await confirmOrder({
        ghOrderId: Number(orderId),
        estimatedDelivery: date ? new Date(date).toISOString() : null,
      });

      alert("Confirmed successfully");
      await load();
    } catch (e) {
      alert(e?.response?.data?.message || e?.response?.data || "Confirm failed");
    } finally {
      setBusyOrderId(null);
    }
  };

  return (
    <div className="container" style={{ padding: "18px 0" }}>
      <div className="card" style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="space" style={{ alignItems: "center" }}>
          <h2 className="h1" style={{ margin: 0 }}>
            Confirm Assigned Orders
          </h2>

          <button className="btn outline" onClick={load} disabled={loading}>
            {loading ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {/* Loading */}
        {loading && <div className="muted" style={{ marginTop: 12 }}>Loading assigned orders...</div>}

        {/* Empty state */}
        {!loading && orders.length === 0 && (
          <div
            style={{
              marginTop: 14,
              padding: 16,
              borderRadius: 14,
              border: "1px dashed rgba(15,23,42,0.18)",
              background: "rgba(255,255,255,0.6)",
            }}
          >
            <div style={{ fontWeight: 1000, color: "#0f172a" }}>No assigned orders</div>
            <div className="muted" style={{ marginTop: 6, lineHeight: 1.6 }}>
              You don’t have any items assigned yet.
              <br />
              Wait for Admin to confirm quotations and place orders to distributors.
            </div>
          </div>
        )}

        {/* Orders */}
        {!loading && orders.length > 0 && (
          <div style={{ marginTop: 14, display: "grid", gap: 12 }}>
            {orders.map((o) => {
              const allConfirmed = (o.items || []).every((x) => x.isConfirmedByDistributor);

              return (
                <div
                  key={o.id}
                  className="card"
                  style={{
                    background: "rgba(255,255,255,0.75)",
                    border: "1px solid rgba(15,23,42,0.08)",
                    boxShadow: "0 10px 25px rgba(2,6,23,0.05)",
                  }}
                >
                  <div className="space" style={{ alignItems: "flex-start", gap: 14 }}>
                    <div>
                      <div style={{ fontWeight: 1000, fontSize: 16, color: "#0f172a" }}>
                        Order #{o.id}
                      </div>
                      <div className="muted" style={{ marginTop: 4 }}>
                        {o.customerName} • {o.customerEmail}
                      </div>
                      <div className="muted" style={{ marginTop: 6 }}>
                        Status: <b>{o.status}</b>
                      </div>
                    </div>

                    <div style={{ textAlign: "right" }}>
                      <div className="muted">Override Delivery (optional)</div>
                      <input
                        className="input"
                        type="date"
                        value={etaByOrder[o.id] || ""}
                        onChange={(e) => setEtaByOrder((p) => ({ ...p, [o.id]: e.target.value }))}
                        style={{ width: 200, marginTop: 6 }}
                      />
                    </div>
                  </div>

                  <div style={{ marginTop: 12, overflowX: "auto" }}>
                    <table className="table" style={{ margin: 0, minWidth: 820 }}>
                      <thead>
                        <tr>
                          <th>Product</th>
                          <th>Qty</th>
                          <th>Unit Price</th>
                          <th>ETA</th>
                          <th>Confirm Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {(o.items || []).map((i) => (
                          <tr key={i.id}>
                            <td style={{ fontWeight: 900 }}>{i.productId}</td>
                            <td>{i.quantity}</td>
                            <td>{i.unitPrice ?? "-"}</td>
                            <td>{i.estimatedDelivery ? String(i.estimatedDelivery).slice(0, 10) : "-"}</td>
                            <td>
                              {i.isConfirmedByDistributor ? (
                                <span style={{ fontWeight: 900, color: "#16a34a" }}>Confirmed</span>
                              ) : (
                                <span style={{ fontWeight: 900, color: "#b45309" }}>Pending</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="space" style={{ marginTop: 12 }}>
                    <div className="muted">
                      Confirming will confirm <b>ONLY your assigned items</b>.
                    </div>

                    <button
                      className="btn"
                      onClick={() => doConfirm(o.id)}
                      disabled={busyOrderId === o.id || allConfirmed}
                      title={allConfirmed ? "Already confirmed" : ""}
                    >
                      {busyOrderId === o.id
                        ? "Confirming..."
                        : allConfirmed
                        ? "Already Confirmed"
                        : "Confirm My Items"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
