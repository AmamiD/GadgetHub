import { useEffect, useState } from "react";
import { getMyOrders, getOrderById } from "../api/orderService";

export default function OrderTracking() {
  const [orders, setOrders] = useState([]);
  const [orderId, setOrderId] = useState("");
  const [selected, setSelected] = useState(null);
  const [busy, setBusy] = useState(false);
  const [loadingList, setLoadingList] = useState(false);

  const loadMyOrders = async () => {
    setLoadingList(true);
    try {
      const res = await getMyOrders();
      setOrders(Array.isArray(res) ? res : []);
    } catch (e) {
      alert(e?.response?.data?.message || e?.response?.data || "Failed to load your orders. Please login again.");
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    loadMyOrders();
  }, []);

  const track = async (id) => {
    if (!id) return;
    setBusy(true);
    setSelected(null);
    try {
      const res = await getOrderById(id);
      setSelected(res);
    } catch (e) {
      // if user tries other user's order, backend should return 403/404
      alert(e?.response?.data?.message || e?.response?.data || "Order not found / not allowed.");
    } finally {
      setBusy(false);
    }
  };

  const onSearch = () => {
    const id = Number(orderId);
    if (!id || id <= 0) return alert("Please enter a valid Order ID");
    track(id);
  };

  return (
    <div className="container">
      <div className="card">
        <div className="space">
          <h2 className="h1">Track Orders</h2>
          <button className="btn outline" onClick={loadMyOrders} disabled={loadingList}>
            {loadingList ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {/* Search Bar */}
        <div className="row" style={{ marginTop: 12 }}>
          <div style={{ flex: 1, minWidth: 220 }}>
            <label>Search by Order ID</label>
            <input
              className="input"
              placeholder="e.g. 8"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && onSearch()}
            />
          </div>

          <div style={{ display: "flex", alignItems: "end" }}>
            <button className="btn" onClick={onSearch} disabled={busy || !orderId}>
              {busy ? "Tracking..." : "Track"}
            </button>
          </div>
        </div>

        {/* My Orders List */}
        <div style={{ marginTop: 16 }}>
          <h3 className="h2">My Orders</h3>

          {loadingList ? (
            <div className="muted">Loading your orders...</div>
          ) : orders.length === 0 ? (
            <div className="muted">No orders found.</div>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td style={{ fontWeight: 800 }}>#{o.id}</td>
                    <td>{o.status}</td>
                    <td className="muted">
                      {o.createdAt ? new Date(o.createdAt).toLocaleString() : "-"}
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <button className="btn outline" onClick={() => track(o.id)} disabled={busy}>
                        Track
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Order Details */}
      {selected && (
        <div className="card" style={{ marginTop: 16 }}>
          <div className="space">
            <div>
              <div style={{ fontWeight: 900, fontSize: 18 }}>Order #{selected.id}</div>
              <div className="muted">{selected.customerName} • {selected.customerEmail}</div>
            </div>
            <div style={{ fontWeight: 900 }}>{selected.status}</div>
          </div>

          <div className="row" style={{ marginTop: 12 }}>
            <div className="card" style={{ flex: 1, minWidth: 240 }}>
              <div className="muted">Total</div>
              <div style={{ fontWeight: 900, fontSize: 18 }}>
                {selected.totalAmount ?? "Pending"}
              </div>
            </div>

            <div className="card" style={{ flex: 1, minWidth: 240 }}>
              <div className="muted">Estimated Delivery</div>
              <div style={{ fontWeight: 900, fontSize: 18 }}>
                {selected.estimatedDelivery ? new Date(selected.estimatedDelivery).toLocaleDateString() : "Pending"}
              </div>
            </div>
          </div>

          <div style={{ marginTop: 14 }}>
            <h3 className="h2">Items</h3>
            <table className="table">
              <thead>
                <tr>
                  <th>Product ID</th>
                  <th>Qty</th>
                  <th>Unit Price</th>
                  <th>Distributor</th>
                </tr>
              </thead>
              <tbody>
                {(selected.items || []).map((i, idx) => (
                  <tr key={idx}>
                    <td>{i.productId}</td>
                    <td>{i.quantity}</td>
                    <td>{i.unitPrice ?? "-"}</td>
                    <td>{i.distributorName ?? "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="muted" style={{ marginTop: 8 }}>
              Note: Unit price and distributor appear after distributors confirm.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
