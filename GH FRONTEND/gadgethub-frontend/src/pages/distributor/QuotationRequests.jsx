import { useEffect, useState } from "react";
import { getQuotationRequests } from "../../api/distributorService";
import { Link } from "react-router-dom";

export default function QuotationRequests() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getQuotationRequests().then(setOrders);
  }, []);

  return (
    <div className="container">
      <div className="card">
        <h2 className="h1">Quotation Requests</h2>

        {!orders.length ? (
          <div className="muted">No quotation requests.</div>
        ) : (
          orders.map((o) => (
            <div key={o.id} className="card" style={{ marginTop: 12 }}>
              <div className="space">
                <div style={{ fontWeight: 900 }}>Order #{o.id}</div>
                <Link className="btn" to={`/distributor/quotation-requests/${o.id}/submit`}>
                  Submit Quotation
                </Link>
              </div>

              <div className="muted">Customer: {o.customerName || "-"}</div>

              <table className="table" style={{ marginTop: 10 }}>
                <thead>
                  <tr>
                    <th>ProductId</th>
                    <th>Qty</th>
                  </tr>
                </thead>
                <tbody>
                  {o.items.map((i) => (
                    <tr key={i.productId}>
                      <td>{i.productId}</td>
                      <td>{i.quantity}</td>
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
