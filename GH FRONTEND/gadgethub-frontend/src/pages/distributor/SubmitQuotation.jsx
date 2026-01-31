import { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getQuotationRequests, submitQuotation } from "../../api/distributorService";
import { getProducts } from "../../api/productService";

export default function SubmitQuotation() {
  const { orderId } = useParams();
  const oid = Number(orderId);
  const nav = useNavigate();

  const [order, setOrder] = useState(null);
  const [products, setProducts] = useState([]);
  const [eta, setEta] = useState(""); // yyyy-mm-dd
  const [items, setItems] = useState([]); // {productId, quantityAvailable, unitPrice}
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    (async () => {
      const [orders, prods] = await Promise.all([getQuotationRequests(), getProducts()]);
      setProducts(prods);
      const found = orders.find((o) => o.id === oid);
      setOrder(found || null);
      setItems((found?.items || []).map((i) => ({ productId: i.productId, quantityAvailable: i.quantity, unitPrice: 0 })));
    })();
  }, [oid]);

  const productName = useMemo(() => {
    const map = {};
    for (const p of products) map[p.id] = p.name;
    return map;
  }, [products]);

  const totalPrice = useMemo(() => {
    if (!order) return 0;
    const qtyMap = {};
    for (const it of order.items) qtyMap[it.productId] = it.quantity;
    return items.reduce((sum, it) => sum + Number(it.unitPrice || 0) * Number(qtyMap[it.productId] || 0), 0);
  }, [items, order]);

  const submit = async () => {
    if (!order) return;
    if (!eta) return alert("Please set Estimated Delivery date");

    setBusy(true);
    try {
      
      const payload = {
        orderId: oid,
        totalPrice,
        estimatedDelivery: new Date(eta).toISOString(),
        items: items.map((i) => ({
          productId: i.productId,
          quantityAvailable: Number(i.quantityAvailable || 0),
          unitPrice: Number(i.unitPrice || 0),
        })),
      };

      await submitQuotation(payload);
      alert("Quotation submitted successfully");
      nav("/distributor/quotation-requests");
    } catch (e) {
      alert(e?.response?.data || "Failed to submit quotation");
    } finally {
      setBusy(false);
    }
  };

  if (!order) return <div className="container"><div className="card">Loading...</div></div>;

  return (
    <div className="container">
      <div className="card">
        <h2 className="h1">Submit Quotation • Order #{oid}</h2>

        <div style={{ marginBottom: 12 }}>
          <label>Estimated Delivery</label>
          <input className="input" type="date" value={eta} onChange={(e) => setEta(e.target.value)} />
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Requested Qty</th>
              <th>Qty Available</th>
              <th>Unit Price</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((oi, idx) => (
              <tr key={oi.productId}>
                <td>{productName[oi.productId] || `Product ${oi.productId}`}</td>
                <td>{oi.quantity}</td>
                <td>
                  <input
                    className="input"
                    type="number"
                    value={items[idx]?.quantityAvailable ?? 0}
                    onChange={(e) => {
                      const v = e.target.value;
                      setItems((prev) => prev.map((x, i) => (i === idx ? { ...x, quantityAvailable: v } : x)));
                    }}
                  />
                </td>
                <td>
                  <input
                    className="input"
                    type="number"
                    value={items[idx]?.unitPrice ?? 0}
                    onChange={(e) => {
                      const v = e.target.value;
                      setItems((prev) => prev.map((x, i) => (i === idx ? { ...x, unitPrice: v } : x)));
                    }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="space" style={{ marginTop: 14 }}>
          <div className="muted">Computed Total: <b>{totalPrice}</b></div>
          <button className="btn" onClick={submit} disabled={busy}>
            {busy ? "Submitting..." : "Submit Quotation"}
          </button>
        </div>
      </div>
    </div>
  );
}
