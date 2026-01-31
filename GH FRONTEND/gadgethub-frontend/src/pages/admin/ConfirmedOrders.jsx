import { useEffect, useState } from "react";
import { getConfirmedOrders } from "../../api/adminOrderService";

export default function ConfirmedOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getConfirmedOrders().then(setOrders);
  }, []);

  return (
    <div className="container">
      <div className="card">
        <h2 className="h1">Confirmed Orders</h2>

        {!orders.length ? (
          <div className="muted">No confirmed orders yet.</div>
        ) : (
          orders.map((o) => (
            <div key={o.id} className="card" style={{ marginTop: 12 }}>
              <div className="space">
                <div style={{ fontWeight: 900 }}>Order #{o.id}</div>
                <div style={{ fontWeight: 800 }}>{o.status}</div>
              </div>
              <div className="muted">{o.customerName} • {o.customerEmail}</div>
              <div className="muted" style={{ marginTop: 8 }}>
                Total: {o.totalAmount} • Delivery: {String(o.estimatedDelivery).slice(0, 10)}
              </div>

              <table className="table" style={{ marginTop: 10 }}>
                <thead>
                  <tr>
                    <th>ProductId</th>
                    <th>Qty</th>
                    <th>Unit</th>
                    <th>Distributor</th>
                  </tr>
                </thead>
                <tbody>
                  {o.items.map((i, idx) => (
                    <tr key={idx}>
                      <td>{i.productId}</td>
                      <td>{i.quantity}</td>
                      <td>{i.unitPrice}</td>
                      <td>{i.distributorName || i.distributorId}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
