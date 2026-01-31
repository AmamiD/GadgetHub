import { useEffect, useState } from "react";
import { getPendingOrders, requestQuotations } from "../../api/adminOrderService";
import { useNavigate } from "react-router-dom";

export default function PendingOrders() {
  const [orders, setOrders] = useState([]);
  const [busyId, setBusyId] = useState(null);
  const navigate = useNavigate();

  const load = async () => setOrders(await getPendingOrders());

  useEffect(() => { load(); }, []);

  const send = async (orderId) => {
    setBusyId(orderId);
    try {
      await requestQuotations(orderId);
      await load();
      alert("Quotation requests sent. Wait for distributors to submit, then open quotations page.");
      navigate(`/admin/orders/${orderId}/quotations`);
    } catch (e) {
      alert(e?.response?.data || "Failed to request quotations");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2 className="h1">Pending Orders</h2>

        {!orders.length ? (
          <div className="muted">No pending orders.</div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Items</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td style={{ fontWeight: 800 }}>#{o.id}</td>
                  <td>{o.customerName}</td>
                  <td>{o.itemCount}</td>
                  <td style={{ textAlign: "right" }}>
                    <button className="btn" onClick={() => send(o.id)} disabled={busyId === o.id}>
                      {busyId === o.id ? "Sending..." : "Request Quotations"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
