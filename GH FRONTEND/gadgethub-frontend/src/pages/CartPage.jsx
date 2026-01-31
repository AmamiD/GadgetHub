import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";
import { createOrder } from "../api/orderService";

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const totalQty = useMemo(() => cart.reduce((a, i) => a + (i.quantity || 1), 0), [cart]);

  if (!user || user.role !== "Customer") {
    return <div className="container"><div className="card">Please log in as a customer to access the cart.</div></div>;
  }

  const handlePlaceOrder = async () => {
    if (!cart.length) return alert("Cart is empty!");
    setLoading(true);
    try {
      const orderData = {
        items: cart.map((p) => ({ productId: p.id, quantity: p.quantity })),
      };

      const res = await createOrder(orderData);
      alert(`Order placed!\nOrder ID: ${res.orderId}\nStatus: ${res.status}`);
      clearCart();
      navigate("/orders/track");
    } catch (e) {
      alert(e?.response?.data || "Failed to place order. Please login again and try.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="space" style={{ marginBottom: 14 }}>
        <h2 className="h1">Your Cart</h2>
        <div className="muted">{totalQty} items</div>
      </div>

      <div className="card">
        {!cart.length ? (
          <div className="muted">Your cart is empty.</div>
        ) : (
          <>
            <table className="table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>SKU</th>
                  <th>Qty</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {cart.map((p) => (
                  <tr key={p.id}>
                    <td style={{ fontWeight: 700 }}>{p.name}</td>
                    <td className="muted">{p.sku}</td>
                    <td>{p.quantity}</td>
                    <td style={{ textAlign: "right" }}>
                      <button className="btn danger" onClick={() => removeFromCart(p.id)}>Remove</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ marginTop: 14 }}>
              <button className="btn" style={{ width: "100%" }} onClick={handlePlaceOrder} disabled={loading}>
                {loading ? "Placing Order..." : "Place Order"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
