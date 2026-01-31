import { useState } from "react";
import { getOrderStatus } from "../../api/distributorService";

export default function OrderStatus() {
  const [orderId, setOrderId] = useState("");
  const [data, setData] = useState(null);

  const check = async () => {
    setData(null);
    try {
      const res = await getOrderStatus(orderId);
      setData(res);
    } catch (e) {
      alert(e?.response?.data || "Failed");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2 className="h1">Order Status</h2>

        <div className="row">
          <div style={{ flex: 1, minWidth: 220 }}>
            <label>Order ID</label>
            <input className="input" value={orderId} onChange={(e) => setOrderId(e.target.value)} />
          </div>
          <div style={{ display: "flex", alignItems: "end" }}>
            <button className="btn" disabled={!orderId} onClick={check}>Check</button>
          </div>
        </div>

        {data && (
          <div style={{ marginTop: 14 }}>
            {data.selected === false ? (
              <div className="muted">{data.message}</div>
            ) : (
              <>
                <div className="space">
                  <div style={{ fontWeight: 900 }}>Order #{data.id}</div>
                  <div style={{ fontWeight: 800 }}>{data.status || "Selected"}</div>
                </div>

                <table className="table" style={{ marginTop: 10 }}>
                  <thead>
                    <tr>
                      <th>ProductId</th>
                      <th>Qty</th>
                      <th>Unit</th>
                      <th>ETA</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.items?.map((i, idx) => (
                      <tr key={idx}>
                        <td>{i.productId}</td>
                        <td>{i.quantity}</td>
                        <td>{i.unitPrice}</td>
                        <td>{String(i.estimatedDelivery).slice(0, 10)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
