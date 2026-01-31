import { useState } from "react";
import { confirmOrder } from "../../api/distributorService";

export default function ConfirmOrder() {
  const [orderId, setOrderId] = useState("");
  const [eta, setEta] = useState("");

  const confirm = async () => {
    try {
      await confirmOrder({
        ghOrderId: Number(orderId),
        estimatedDelivery: eta ? new Date(eta).toISOString() : null,
      });
      alert("Order confirmed");
    } catch (e) {
      alert(e?.response?.data || "Confirm failed");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2 className="h1">Confirm Assigned Order</h2>

        <div className="row">
          <div style={{ flex: 1, minWidth: 220 }}>
            <label>Order ID</label>
            <input className="input" value={orderId} onChange={(e) => setOrderId(e.target.value)} />
          </div>
          <div style={{ flex: 1, minWidth: 220 }}>
            <label>Estimated Delivery (optional)</label>
            <input className="input" type="date" value={eta} onChange={(e) => setEta(e.target.value)} />
          </div>
        </div>

        <button className="btn" style={{ marginTop: 14 }} onClick={confirm} disabled={!orderId}>
          Confirm
        </button>
      </div>
    </div>
  );
}
